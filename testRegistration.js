const API_URL = 'http://localhost:5000';

async function testRegistration() {
  try {
    console.log('Testing User Registration...\n');
    
    const testUser = {
      name: 'joe don',
      email: 'joedon@example.com',
      password: 'password123',
      role: 'Fleet Manager'
    };

    console.log('📤 Sending registration request with:', testUser);
    
    const response = await fetch(`${API_URL}/api/users/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(testUser),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('❌ Registration failed:', response.status, data);
      return false;
    }

    console.log('✅ Registration successful!');
    console.log('Response:', data);
    return true;

  } catch (error) {
    console.error('❌ Error:', error.message);
    return false;
  }
}

testRegistration().then(success => {
  if (success) {
    console.log('\n✅ Test passed! You can now check your database.');
  } else {
    console.log('\n❌ Test failed! Check the errors above.');
  }
  process.exit(success ? 0 : 1);
});
