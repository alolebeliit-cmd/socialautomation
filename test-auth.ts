import { authOptions } from "./apps/web/src/app/api/auth/[...nextauth]/route";

async function test() {
  try {
    const provider = authOptions.providers.find(p => p.id === "credentials") as any;
    const result = await provider.options.authorize({ email: "ronohb70@gmail.com", password: "password123" });
    console.log("Authorize Result:", result);
  } catch (error) {
    console.error("Authorize Error:", error);
  }
}

test();
