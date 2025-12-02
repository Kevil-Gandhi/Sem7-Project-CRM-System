const axios = require('axios');

async function testEmployeeUpdate() {
    console.log('🧪 Testing Employee Update...');
    try {
        // Get employee 2
        const employee = await axios.get('http://localhost:5000/api/employees/2');
        console.log('Current employee:', employee.data.firstName);
        
        // Update employee
        const updateData = {
            id: 2,
            firstName: 'Rachel UPDATED',
            lastName: employee.data.lastName,
            email: employee.data.email,
            phone: employee.data.phone,
            position: employee.data.position,
            departmentId: employee.data.departmentId,
            salary: employee.data.salary,
            status: employee.data.status,
            hireDate: employee.data.hireDate,
            address: employee.data.address || ''
        };
        
        const updateResponse = await axios.put('http://localhost:5000/api/employees/2', updateData);
        console.log('✅ Employee update API works!');
        
        // Verify update
        const updatedEmployee = await axios.get('http://localhost:5000/api/employees/2');
        console.log('Updated employee:', updatedEmployee.data.firstName);
        
    } catch (error) {
        console.log('❌ Employee update failed:', error.response?.data || error.message);
    }
}

async function testMeetingCreation() {
    console.log('\n🧪 Testing Meeting Creation...');
    try {
        // Test with client name
        const meetingData = {
            title: 'Test Meeting JS',
            description: 'Testing from script',
            start: '2025-11-28T17:00:00',
            end: '2025-11-28T18:00:00',
            location: 'Test Room',
            clientId: 0,
            clientName: 'Amit Singh',
            meetingTypeId: 1
        };
        
        const response = await axios.post('http://localhost:5000/api/calendar/meeting', meetingData);
        console.log('✅ Meeting creation API works!', response.data);
        
    } catch (error) {
        console.log('❌ Meeting creation failed:', error.response?.data || error.message);
    }
}

async function runTests() {
    await testEmployeeUpdate();
    await testMeetingCreation();
}

runTests();
