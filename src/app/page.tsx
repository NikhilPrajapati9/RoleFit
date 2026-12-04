import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";

export default async function HomePage() {
  const session = await getSession();

  if (!session?.user) {
    redirect("/sign-in");
  }

  // Agar home page hi dashboard dikhana hai toh UI render karo,
  // ya seedha /dashboard par bhej do:
  redirect("/dashboard");
}