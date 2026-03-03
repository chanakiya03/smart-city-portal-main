@echo off
echo Running makemigrations... > migrate.log
venv\Scripts\python.exe manage.py makemigrations >> migrate.log 2>&1
echo Running migrate... >> migrate.log
venv\Scripts\python.exe manage.py migrate >> migrate.log 2>&1
echo Creating superuser (admin/admin)... >> migrate.log
venv\Scripts\python.exe -c "import os; import django; os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'smart_city_backend.settings'); django.setup(); from django.contrib.auth.models import User; User.objects.filter(username='admin').exists() or User.objects.create_superuser('admin', 'admin@example.com', 'admin')" >> migrate.log 2>&1
echo Done. >> migrate.log
