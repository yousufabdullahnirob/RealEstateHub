import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model

User = get_user_model()

try:
    if not User.objects.filter(username='admin').exists():
        User.objects.create_superuser('admin', 'admin@example.com', 'admin')
        print("Superuser 'admin' created with password 'admin'")
    else:
        print("Superuser 'admin' already exists")
        
    # Create a regular seller user
    if not User.objects.filter(username='seller').exists():
        user = User.objects.create_user('seller', 'seller@example.com', 'seller')
        user.is_seller = True
        user.save()
        print("Seller user 'seller' created with password 'seller'")
    else:
        print("Seller user 'seller' already exists")

except Exception as e:
    print(f"Error: {e}")
