const { SignJWT } = require("jose");

async function testApi() {
  const secretString = "super_secret_jwt_key";
  const payload = { id: "123", email: "test@example.com", name: "Test", role: "USER", organizationId: "org-1" };
  
  const secretKey = new TextEncoder().encode(secretString);
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .sign(secretKey);
    
  console.log("Generated Token:", token);
  
  try {
    const res = await fetch("http://localhost:4000/api/ai/generate-caption", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Cookie": `next-auth.session-token=${token}`
      },
      body: JSON.stringify({ topic: "Hello World" })
    });
    
    const text = await res.text();
    console.log("API Response Status:", res.status);
    console.log("API Response Body:", text);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

testApi();
