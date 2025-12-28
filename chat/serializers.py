from rest_framework import serializers
from .models import Message

class MessageSerializer(serializers.ModelSerializer):
    sender_username = serializers.ReadOnlyField(source='sender.username')
    recipient_username = serializers.ReadOnlyField(source='recipient.username')
    property_title = serializers.ReadOnlyField(source='property.title')

    class Meta:
        model = Message
        fields = ['id', 'sender', 'sender_username', 'recipient', 'recipient_username', 
                  'property', 'property_title', 'content', 'timestamp', 'is_read']
        read_only_fields = ['sender', 'recipient', 'timestamp', 'is_read']

    def create(self, validated_data):
        # We'll set sender and recipient in the view
        return Message.objects.create(**validated_data)
