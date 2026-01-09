import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const supabase = createServerComponentClient({
    cookies: () => cookieStore as any,
  });
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) {
    // Redirect to dashboard - the dashboard page will handle role-specific rendering
    redirect("/dashboard");
  }

  return <>{children}</>;
}
