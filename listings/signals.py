from django.db.models.signals import pre_save
from django.dispatch import receiver
from django.core.mail import send_mail
from django.conf import settings
from .models import Property

@receiver(pre_save, sender=Property)
def property_status_notification(sender, instance, **kwargs):
    # Check if this is an update (not creation) and is_verified changed
    if instance.pk:
        try:
            old_instance = Property.objects.get(pk=instance.pk)
            if old_instance.is_verified != instance.is_verified:
                status_text = "APPROVED" if instance.is_verified else "UNVERIFIED/PENDING"
                
                subject = f"Property Update: {instance.title}"
                message = f"Hello {instance.seller.username},\n\nYour property listing '{instance.title}' status has changed to: {status_text}.\n\n"
                
                if instance.is_verified:
                    message += "It is now visible to all users on the platform!"
                
                send_mail(subject, message, settings.DEFAULT_FROM_EMAIL, [instance.seller.email])
        except Property.DoesNotExist:
            pass # Should not happen on update but safe to ignore
