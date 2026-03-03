@echo off
echo Starting Django project initialization... > init.log
venv\Scripts\django-admin.exe startproject smart_city_backend . >> init.log 2>&1
venv\Scripts\python.exe manage.py startapp api >> init.log 2>&1
echo Done. >> init.log
