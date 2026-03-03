@echo off
echo Starting Python setup... > setup.log
C:\Users\CHANAKIYA\AppData\Local\Programs\Python\Python310\python.exe -m venv venv >> setup.log 2>&1
echo Venv created. Installing dependencies... >> setup.log
venv\Scripts\python.exe -m pip install --upgrade pip >> setup.log 2>&1
venv\Scripts\pip.exe install django djangorestframework django-cors-headers >> setup.log 2>&1
echo Done. >> setup.log
