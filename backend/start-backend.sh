#!/bin/bash

# CRM Backend Startup Script
cd /home/kevil-gandhi/CRM/backend

# Kill any existing backend process
pkill -f "CRM" 2>/dev/null

# Start the backend with proper URL configuration
ASPNETCORE_URLS="http://0.0.0.0:5000;https://0.0.0.0:5001" nohup ./bin/Debug/net8.0/CRM > backend.log 2>&1 &

echo "Backend started successfully!"
echo "Swagger UI available at: http://localhost:5000/swagger"
echo "API available at: http://localhost:5000"
echo "Logs: tail -f /home/kevil-gandhi/CRM/backend/backend.log"
