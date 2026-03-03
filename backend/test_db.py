import os
import django

def test_db():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'smart_city_backend.settings')
    django.setup()
    
    try:
        from api.models import Issue
        print([(i.id, i.status) for i in Issue.objects.all()])
    except Exception as e:
        print("Database error:", e)

if __name__ == '__main__':
    test_db()
