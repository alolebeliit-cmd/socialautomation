const { SignJWT, jwtVerify } = require("jose");
const jwt = require("jsonwebtoken");

async function test() {
  const secretString = "super_secret_jwt_key";
  const payload = { id: "123", email: "test@example.com", name: "Test" };
  
  // 1. Encode with jose
  const secretKey = new TextEncoder().encode(secretString);
  const token = await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .sign(secretKey);
    
  console.log("Token from jose:", token);
  
  // 2. Decode with jsonwebtoken (like AuthGuard)
  try {
    const decoded = jwt.verify(token, secretString, { algorithms: ["HS256"] });
    console.log("Decoded by jsonwebtoken:", decoded);
  } catch (err) {
    console.error("jsonwebtoken verify error:", err);
  }
}

test();
