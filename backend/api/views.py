from rest_framework import viewsets, mixins
from rest_framework.decorators import api_view
from rest_framework.response import Response
from .models import Issue, CityStat, AQIZone, FieldCrew, TourismSite, PortalAdmin
from .serializers import (
    IssueSerializer, CityStatSerializer, AQIZoneSerializer,
    FieldCrewSerializer, TourismSiteSerializer, PortalAdminSerializer
)

class IssueViewSet(viewsets.ModelViewSet):
    queryset = Issue.objects.all().order_by('-created_at')
    serializer_class = IssueSerializer

class CityStatViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = CityStat.objects.all().order_by('-timestamp')
    serializer_class = CityStatSerializer

class AQIZoneViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AQIZone.objects.all()
    serializer_class = AQIZoneSerializer

class FieldCrewViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = FieldCrew.objects.all()
    serializer_class = FieldCrewSerializer

class TourismSiteViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TourismSite.objects.all()
    serializer_class = TourismSiteSerializer

@api_view(['GET'])
def authority_dashboard_summary(request):
    total_issues = Issue.objects.count()
    resolved = Issue.objects.filter(status='Resolved').count()
    pending = Issue.objects.filter(status__in=['Open', 'Assigned', 'In Progress']).count()
    
    return Response({
        'total_complaints': total_issues,
        'resolved_this_week': resolved, # simplified logic
        'pending': pending,
        'avg_resolution_time': '3.8 days'
    })

@api_view(['POST'])
def admin_login(request):
    name = request.data.get('name')
    password = request.data.get('password')
    
    # Auto-create default admin if no admins exist
    if not PortalAdmin.objects.exists():
        PortalAdmin.objects.create(name='admin', password='admin', phone='0000000000')

    try:
        admin = PortalAdmin.objects.get(name=name, password=password)
        serializer = PortalAdminSerializer(admin)
        return Response({'success': True, 'admin': serializer.data})
    except PortalAdmin.DoesNotExist:
        return Response({'success': False, 'error': 'Invalid credentials'}, status=401)

@api_view(['POST'])
def admin_signup(request):
    serializer = PortalAdminSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({'success': True, 'admin': serializer.data}, status=201)
    return Response({'success': False, 'errors': serializer.errors}, status=400)
