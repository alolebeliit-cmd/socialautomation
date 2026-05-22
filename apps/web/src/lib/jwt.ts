import { SignJWT, jwtVerify } from "jose";
import { JWTEncodeParams, JWTDecodeParams } from "next-auth/jwt";

export const jwtOptions = {
  encode: async ({ secret, token }: JWTEncodeParams): Promise<string> => {
    if (!token) return "";
    const jwtSecret = process.env.JWT_SECRET || "super_secret_jwt_key";
    try {
      const secretKey = new TextEncoder().encode(jwtSecret);
      return await new SignJWT(token as any)
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .sign(secretKey);
    } catch (e) {
      console.error("JWT Encode error:", e);
      return "";
    }
  },
  decode: async ({ secret, token }: JWTDecodeParams): Promise<any> => {
    if (!token) return null;
    const jwtSecret = process.env.JWT_SECRET || "super_secret_jwt_key";
    try {
      const secretKey = new TextEncoder().encode(jwtSecret);
      const { payload } = await jwtVerify(token, secretKey, {
        algorithms: ["HS256"],
      });
      return payload;
    } catch (e) {
      return null;
    }
  },
};
