from rest_framework import serializers
from .models import Property, PropertyImage

class PropertyImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyImage
        fields = ['id', 'image', 'is_interior']

class PropertySerializer(serializers.ModelSerializer):
    images = PropertyImageSerializer(many=True, read_only=True)
    seller = serializers.ReadOnlyField(source='seller.username')
    seller_id = serializers.ReadOnlyField(source='seller.id')
    
    class Meta:
        model = Property
        fields = '__all__'
        extra_kwargs = {
            'seller': {'read_only': True},
            'is_verified': {'read_only': True},
            'view_count': {'read_only': True}
        }

class PropertyAdminSerializer(PropertySerializer):
    class Meta(PropertySerializer.Meta):
        extra_kwargs = {
            'seller': {'read_only': True},
            'is_verified': {'read_only': False} # Allowed for admins
        }
