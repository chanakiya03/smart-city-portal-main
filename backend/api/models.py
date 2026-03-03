from django.db import models
import uuid

class Issue(models.Model):
    CATEGORY_CHOICES = [
        ('pothole', 'Pothole / Road Damage'),
        ('water', 'Water Supply Issue'),
        ('garbage', 'Garbage / Waste'),
        ('electricity', 'Streetlight / Power'),
        ('construction', 'Illegal Construction'),
        ('park', 'Parks / Public Spaces'),
    ]
    STATUS_CHOICES = [
        ('Open', 'Open'),
        ('Assigned', 'Assigned'),
        ('In Progress', 'In Progress'),
        ('Resolved', 'Resolved'),
    ]
    PRIORITY_CHOICES = [
        ('Low', 'Low'),
        ('Medium', 'Medium'),
        ('High', 'High'),
        ('Critical', 'Critical'),
    ]

    complaint_id = models.CharField(max_length=50, unique=True, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    district = models.CharField(max_length=100)
    ward = models.CharField(max_length=50)
    address = models.CharField(max_length=255)
    title = models.CharField(max_length=255)
    description = models.TextField()
    contact_name = models.CharField(max_length=100)
    contact_phone = models.CharField(max_length=20)
    contact_email = models.EmailField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='Open')
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='Medium')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        if not self.complaint_id:
            # Generate a simple formatted ID like TN-2026-UUID
            self.complaint_id = f"TN-2026-{str(uuid.uuid4())[:8].upper()}"
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.complaint_id} - {self.title}"

class CityStat(models.Model):
    temperature = models.CharField(max_length=20)
    humidity = models.CharField(max_length=20)
    wind_speed = models.CharField(max_length=20)
    rainfall = models.CharField(max_length=20)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Stats at {self.timestamp}"

class AQIZone(models.Model):
    name = models.CharField(max_length=100)
    aqi_value = models.IntegerField()
    status = models.CharField(max_length=50)

    def __str__(self):
        return f"{self.name} - AQI: {self.aqi_value}"

class FieldCrew(models.Model):
    name = models.CharField(max_length=100)
    zone = models.CharField(max_length=50)
    status = models.CharField(max_length=50)
    jobs_count = models.IntegerField(default=0)
    lead_name = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class TourismSite(models.Model):
    name = models.CharField(max_length=100)
    location = models.CharField(max_length=100)
    category = models.CharField(max_length=50)
    rating = models.FloatField()
    timing = models.CharField(max_length=100)
    entry_fee = models.CharField(max_length=100)
    description = models.TextField()
    tag = models.CharField(max_length=50)
    best_time = models.CharField(max_length=50)
    nearest_station = models.CharField(max_length=100)

    def __str__(self):
        return self.name

class PortalAdmin(models.Model):
    name = models.CharField(max_length=100, unique=True)
    phone = models.CharField(max_length=20, blank=True, null=True)
    password = models.CharField(max_length=255)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
