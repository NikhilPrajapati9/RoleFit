import { requireUser } from "@/lib/session";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();

  return (
    <div className="min-h-screen">
      <header className="border-b px-6 py-3 flex items-center justify-between">
        <span className="font-semibold">RoleFit</span>
        <span className="text-sm text-muted-foreground">{user.email}</span>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}