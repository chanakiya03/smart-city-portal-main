@echo off
echo Starting move... > move.log
mkdir src\app src\components src\hooks src\lib >> move.log 2>&1
copy /Y smart-city-portal-main\package.json . >> move.log 2>&1
copy /Y smart-city-portal-main\tsconfig.json . >> move.log 2>&1
copy /Y smart-city-portal-main\postcss.config.mjs . >> move.log 2>&1
copy /Y smart-city-portal-main\next.config.mjs . >> move.log 2>&1
copy /Y smart-city-portal-main\.gitignore . >> move.log 2>&1
copy /Y smart-city-portal-main\components.json . >> move.log 2>&1
copy /Y smart-city-portal-main\pnpm-lock.yaml . >> move.log 2>&1
copy /Y smart-city-portal-main\layout.tsx src\app\ >> move.log 2>&1
copy /Y smart-city-portal-main\page.tsx src\app\ >> move.log 2>&1
copy /Y smart-city-portal-main\globals.css src\app\ >> move.log 2>&1
copy /Y smart-city-portal-main\use-mobile.ts src\hooks\ >> move.log 2>&1
copy /Y smart-city-portal-main\use-mobile.tsx src\hooks\ >> move.log 2>&1
copy /Y smart-city-portal-main\use-toasts.ts src\hooks\ >> move.log 2>&1
copy /Y smart-city-portal-main\utils.ts src\lib\ >> move.log 2>&1
copy /Y "smart-city-portal-main\breadcrumb,tsx" src\components\breadcrumb.tsx >> move.log 2>&1
copy /Y "smart-city-portal-main\hero-section,tsx" src\components\hero-section.tsx >> move.log 2>&1
copy /Y "smart-city-portal-main\authority.tsx 4" src\components\authority.tsx >> move.log 2>&1
copy /Y "smart-city-portal-main\citizen.tsx 4" src\components\citizen.tsx >> move.log 2>&1
copy /Y "smart-city-portal-main\report.tsx 4" src\components\report.tsx >> move.log 2>&1
copy /Y "smart-city-portal-main\tourist.tsx 4" src\components\tourist.tsx >> move.log 2>&1
copy /Y smart-city-portal-main\*.tsx src\components\ >> move.log 2>&1
copy /Y smart-city-portal-main\*.ts src\components\ >> move.log 2>&1
echo Done. >> move.log
