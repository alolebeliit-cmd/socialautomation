import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import AuthProvider from "@/components/providers/AuthProvider";
import Sidebar from "@/components/Sidebar";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  const userName = session.user?.name || session.user?.email || "User";
  const initials = userName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <AuthProvider>
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar userName={userName} userInitials={initials} />
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 pl-0">
          <div className="h-full rounded-2xl border border-glass-border glass relative overflow-hidden">
            {children}
          </div>
        </main>
      </div>
    </AuthProvider>
  );
}
