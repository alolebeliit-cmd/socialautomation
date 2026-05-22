const http = require('http');

async function loginTest() {
  try {
    const res1 = await fetch('http://localhost:3000/api/auth/csrf');
    const csrfData = await res1.json();
    const csrfToken = csrfData.csrfToken;
    const cookies = res1.headers.get('set-cookie');

    console.log("Got CSRF Token:", csrfToken);

    const formData = new URLSearchParams();
    formData.append('email', 'ronohb70@gmail.com');
    formData.append('password', 'password123');
    formData.append('csrfToken', csrfToken);
    formData.append('json', 'true');

    const res2 = await fetch('http://localhost:3000/api/auth/callback/credentials', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Cookie': cookies
      },
      body: formData.toString()
    });

    const result = await res2.json();
    console.log("Login Result:", result);

  } catch (err) {
    console.error("Test failed:", err);
  }
}

loginTest();
