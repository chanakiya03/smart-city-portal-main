from rest_framework import serializers
from .models import Issue, CityStat, AQIZone, FieldCrew, TourismSite, PortalAdmin

class IssueSerializer(serializers.ModelSerializer):
    class Meta:
        model = Issue
        fields = '__all__'
        read_only_fields = ('complaint_id', 'created_at', 'updated_at')

class CityStatSerializer(serializers.ModelSerializer):
    class Meta:
        model = CityStat
        fields = '__all__'

class AQIZoneSerializer(serializers.ModelSerializer):
    class Meta:
        model = AQIZone
        fields = '__all__'

class FieldCrewSerializer(serializers.ModelSerializer):
    class Meta:
        model = FieldCrew
        fields = '__all__'

class TourismSiteSerializer(serializers.ModelSerializer):
    class Meta:
        model = TourismSite
        fields = '__all__'

class PortalAdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = PortalAdmin
        fields = ['id', 'name', 'phone', 'password', 'created_at']
        extra_kwargs = {
            'password': {'write_only': True}
        }
