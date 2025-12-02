#!/bin/bash

echo "🧪 Testing Employee Update..."

# Get current employee data
CURRENT=$(curl -s "http://localhost:5000/api/employees/2")
echo "Current employee: $(echo $CURRENT | jq -r '.firstName')"

# Update employee
UPDATE_RESULT=$(curl -s -X PUT "http://localhost:5000/api/employees/2" \
  -H "Content-Type: application/json" \
  -d '{
    "id": 2,
    "firstName": "Rachel FINAL TEST",
    "lastName": "Kim",
    "email": "rachel.kim@company.com",
    "phone": "555-3002",
    "position": "Senior Accountant",
    "departmentId": 5,
    "salary": 75000,
    "status": "Active",
    "hireDate": "2024-03-01T00:00:00",
    "address": "123 Main St"
  }')

# Check if update worked
UPDATED=$(curl -s "http://localhost:5000/api/employees/2")
UPDATED_NAME=$(echo $UPDATED | jq -r '.firstName')

if [ "$UPDATED_NAME" = "Rachel FINAL TEST" ]; then
    echo "✅ Employee update API works!"
else
    echo "❌ Employee update failed"
fi

echo ""
echo "🧪 Testing Meeting Creation..."

# Test meeting creation with valid client ID
MEETING_RESULT=$(curl -s -X POST "http://localhost:5000/api/calendar/meeting" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Final Test Meeting",
    "description": "Testing from bash script",
    "start": "2025-11-28T21:00:00",
    "end": "2025-11-28T22:00:00",
    "location": "Test Room",
    "clientId": 3,
    "meetingTypeId": 1
  }')

if echo "$MEETING_RESULT" | grep -q "success"; then
    echo "✅ Meeting creation API works!"
    echo "Result: $MEETING_RESULT"
else
    echo "❌ Meeting creation failed"
    echo "Error: $MEETING_RESULT"
fi
