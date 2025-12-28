from rest_framework import viewsets, permissions, filters
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
import django_filters
from .models import Property, PropertyImage
from .serializers import PropertySerializer

class PropertyFilter(django_filters.FilterSet):
    min_price = django_filters.NumberFilter(field_name="price", lookup_expr='gte')
    max_price = django_filters.NumberFilter(field_name="price", lookup_expr='lte')
    min_bedrooms = django_filters.NumberFilter(field_name="bedrooms", lookup_expr='gte')
    country = django_filters.CharFilter(lookup_expr='icontains')
    location = django_filters.CharFilter(lookup_expr='icontains')

    class Meta:
        model = Property
        fields = ['property_type', 'country', 'min_price', 'max_price', 'min_bedrooms', 'is_verified']

class IsSellerOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user and request.user.is_authenticated and request.user.is_seller

    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.seller == request.user

from .serializers import PropertySerializer, PropertyAdminSerializer

class PropertyViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.all()
    # serializer_class removed to use get_serializer_class
    permission_classes = [IsSellerOrReadOnly]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_class = PropertyFilter
    search_fields = ['title', 'description', 'location', 'country']
    ordering_fields = ['price', 'created_at']

    def get_serializer_class(self):
        if self.request.user.is_staff:
            return PropertyAdminSerializer
        return PropertySerializer

    def get_queryset(self):
        user = self.request.user
        # Base queryset: only show non-deleted properties
        queryset = Property.objects.filter(is_deleted=False).order_by('-created_at')

        # Staff can see everything
        if user.is_staff:
            return queryset
        
        # Authenticated users see verified + their own unverified
        if user.is_authenticated:
            from django.db.models import Q
            return queryset.filter(Q(is_verified=True) | Q(seller=user))
        
        # Unauthenticated users only see verified
        return queryset.filter(is_verified=True)

    def perform_create(self, serializer):
        property_instance = serializer.save(seller=self.request.user)
        
        # Handle multiple image uploads
        images = self.request.FILES.getlist('images')
        for image in images:
            PropertyImage.objects.create(property=property_instance, image=image)

    def perform_destroy(self, instance):
        # Soft delete instead of hard delete
        instance.is_deleted = True
        instance.save()

    def retrieve(self, request, *args, **kwargs):
        instance = self.get_object()
        # Increment view count
        instance.view_count += 1
        instance.save(update_fields=['view_count'])
        serializer = self.get_serializer(instance)
        return Response(serializer.data)
