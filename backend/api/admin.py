from django.contrib import admin
from .models import Issue, CityStat, AQIZone, FieldCrew, TourismSite, PortalAdmin

@admin.register(Issue)
class IssueAdmin(admin.ModelAdmin):
    list_display = ('complaint_id', 'title', 'category', 'district', 'status', 'priority', 'created_at')
    list_filter = ('category', 'status', 'priority', 'district')
    search_fields = ('complaint_id', 'title', 'description', 'contact_name')

@admin.register(CityStat)
class CityStatAdmin(admin.ModelAdmin):
    list_display = ('timestamp', 'temperature', 'humidity', 'wind_speed', 'rainfall')

@admin.register(AQIZone)
class AQIZoneAdmin(admin.ModelAdmin):
    list_display = ('name', 'aqi_value', 'status')
    list_filter = ('status',)

@admin.register(FieldCrew)
class FieldCrewAdmin(admin.ModelAdmin):
    list_display = ('name', 'zone', 'status', 'jobs_count', 'lead_name')
    list_filter = ('zone', 'status')

@admin.register(TourismSite)
class TourismSiteAdmin(admin.ModelAdmin):
    list_display = ('name', 'location', 'category', 'rating')
    list_filter = ('category', 'location')
    search_fields = ('name', 'description')

@admin.register(PortalAdmin)
class PortalAdminAdmin(admin.ModelAdmin):
    list_display = ('name', 'phone', 'created_at')
    search_fields = ('name', 'phone')
