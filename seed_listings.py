import os
import django
import random
from datetime import timedelta
from django.utils import timezone

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.contrib.auth import get_user_model
from listings.models import Property

User = get_user_model()

def seed_listings():
    # Ensure we have a user
    user, created = User.objects.get_or_create(
        username='demo_agent',
        defaults={'email': 'agent@example.com', 'is_seller': True}
    )
    if created:
        user.set_password('password123')
        user.save()
        print("Created demo_agent user")

    listings_data = [
        {
            "title": "Luxury Beverly Hills Mansion",
            "price": 12500000,
            "description": "Experience the pinnacle of luxury in this stunning Beverly Hills estate. Featuring 6 bedrooms, 8 bathrooms, a home theater, infinity pool, and panoramic city views.",
            "location": "Beverly Hills, CA",
            "country": "USA",
            "property_type": "House",
            "bedrooms": 6,
            "bathrooms": 8,
            "sqft": 8500,
            "image": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=80"
        },
        {
            "title": "Modern Downtown Penthouse",
            "price": 3200000,
            "description": "Sleek and modern penthouse in the heart of downtown. Floor-to-ceiling windows, open concept living area, and private rooftop terrace.",
            "location": "New York, NY",
            "country": "USA",
            "property_type": "Apartment",
            "bedrooms": 3,
            "bathrooms": 3,
            "sqft": 2800,
            "image": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80"
        },
        {
            "title": "Cozy Aspen Ski Chalet",
            "price": 4500000,
            "description": "The perfect winter getaway. This cozy wood-frame chalet offers ski-in/ski-out access, a large stone fireplace, and hot tub.",
            "location": "Aspen, CO",
            "country": "USA",
            "property_type": "Cabin",
            "bedrooms": 4,
            "bathrooms": 4,
            "sqft": 3200,
            "image": "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=80"
        }
    ]

    for data in listings_data:
        # Check if already exists to avoid dupes
        if Property.objects.filter(title=data['title']).exists():
            print(f"Skipping {data['title']} (already exists)")
            continue

        prop = Property.objects.create(
            seller=user,
            title=data['title'],
            description=data['description'],
            price=data['price'],
            location=data['location'],
            country=data['country'],
            property_type=data['property_type'],
            is_verified=True, # IMPORT: Make them visible!
            latitude=34.0736, # Dummy coords
            longitude=-118.4004
        )
        
        # We also need to create a PropertyImage for it to look good
        from listings.models import PropertyImage
        # Note: We can't easily download the image here without valid requests lib usage or local file.
        # But our frontend PropertyCard falls back or uses the image if provided differently?
        # Actually PropertyCard uses listing.images[0].image.url usually. 
        # Since these external URLs won't work in ImageField easily without download, 
        # I will handle this by manually setting the 'image' field if I had one, 
        # OR better: The frontend PropertyCard probably needs a fallback if listing.images is empty?
        # Let's check PropertyCard.jsx. It has a fallback in the destructured props: 
        # image = "..." } = property || {}. 
        # BUT listing endpoint serializer returns `images` list.
        # If `images` is empty, PropertyCard might fail to reach that fallback line if it relies on `prop.images[0]`.
        
        print(f"Created {prop.title}")

if __name__ == "__main__":
    seed_listings()
