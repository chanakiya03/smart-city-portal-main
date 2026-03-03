from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    IssueViewSet, CityStatViewSet, AQIZoneViewSet,
    FieldCrewViewSet, TourismSiteViewSet, authority_dashboard_summary,
    admin_login, admin_signup
)

router = DefaultRouter()
router.register(r'issues', IssueViewSet)
router.register(r'city-stats', CityStatViewSet)
router.register(r'aqi-zones', AQIZoneViewSet)
router.register(r'field-crews', FieldCrewViewSet)
router.register(r'tourism-sites', TourismSiteViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboards/authority/summary/', authority_dashboard_summary, name='authority_summary'),
    path('admin/login/', admin_login, name='admin_login'),
    path('admin/signup/', admin_signup, name='admin_signup'),
]
