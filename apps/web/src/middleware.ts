import { withAuth } from "next-auth/middleware";
import { jwtOptions } from "@/lib/jwt";

export default withAuth({
  jwt: jwtOptions,
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/compose/:path*",
    "/analytics/:path*",
    "/automations/:path*",
    "/settings/:path*",
  ],
};
