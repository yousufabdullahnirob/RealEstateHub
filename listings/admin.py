from django.contrib import admin

from .models import Property, PropertyImage

class PropertyAdmin(admin.ModelAdmin):
    list_display = ('title', 'seller', 'price', 'is_active_status', 'created_at')
    list_filter = ('is_deleted', 'is_verified', 'property_type')
    search_fields = ('title', 'description', 'location')
    
    def is_active_status(self, obj):
        return not obj.is_deleted
    is_active_status.boolean = True
    is_active_status.short_description = 'Active'

admin.site.register(Property, PropertyAdmin)
admin.site.register(PropertyImage)
