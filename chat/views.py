from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from rest_framework.decorators import action
from django.db.models import Q
from .models import Message
from .serializers import MessageSerializer
from listings.models import Property
from django.contrib.auth import get_user_model

User = get_user_model()

class MessageViewSet(viewsets.ModelViewSet):
    serializer_class = MessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        # Users can see messages they sent OR received
        return Message.objects.filter(Q(sender=user) | Q(recipient=user))

    def perform_create(self, serializer):
        recipient_id = self.request.data.get('recipient')
        property_id = self.request.data.get('property')
        
        try:
            recipient = User.objects.get(id=recipient_id)
        except User.DoesNotExist:
            raise serializers.ValidationError("Recipient not found")

        property_instance = None
        if property_id:
            try:
                property_instance = Property.objects.get(id=property_id)
            except Property.DoesNotExist:
                 raise serializers.ValidationError("Property not found")

        serializer.save(sender=self.request.user, recipient=recipient, property=property_instance)

        # Send Notifications
        try:
            from django.core.mail import send_mail
            from django.conf import settings
            subject = f"New Message from {self.request.user.username}"
            prop_title = property_instance.title if property_instance else "General Inquiry"
            message = f"You have received a new message regarding '{prop_title}'.\n\nLogin to your dashboard to reply."
            send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [recipient.email])
        except Exception as e:
            print(f"Failed to send message notification: {e}")

    @action(detail=False, methods=['get'])
    def inbox(self, request):
        messages = Message.objects.filter(recipient=request.user).order_by('-timestamp')
        serializer = self.get_serializer(messages, many=True)
        return Response(serializer.data)

    @action(detail=False, methods=['get'])
    def outbox(self, request):
        messages = Message.objects.filter(sender=request.user).order_by('-timestamp')
        serializer = self.get_serializer(messages, many=True)
        return Response(serializer.data)
