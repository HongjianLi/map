#!/usr/bin/env bash
echo "$(date +"%F %T.%N") Script started"
datetime=$(date +"%F-%H-%M")
echo "$(date +"%F %T.%N") node index.js"
node index.js
export PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome
echo "$(date +"%F %T.%N") cd weather"
cd weather
echo "$(date +"%F %T.%N") node index.js city"
node index.js city
if [ $? -eq 0 ]; then
echo "$(date +"%F %T.%N") cp city/forecast.json city/forecast/$datetime.json"
cp city/forecast.json city/forecast/$datetime.json # Backup
fi
echo "$(date +"%F %T.%N") node index.js county"
node index.js county
if [ $? -eq 0 ]; then
echo "$(date +"%F %T.%N") cp county/forecast.json county/forecast/$datetime.json"
cp county/forecast.json county/forecast/$datetime.json # Backup
fi
echo "$(date +"%F %T.%N") node index.js province"
node index.js province
if [ $? -eq 0 ]; then
echo "$(date +"%F %T.%N") cp province/forecast.json province/forecast/$datetime.json"
cp province/forecast.json province/forecast/$datetime.json # Backup
fi
echo "$(date +"%F %T.%N") cd .."
cd ..
echo "$(date +"%F %T.%N") Script completed"
