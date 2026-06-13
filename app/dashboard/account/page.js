import AccountClientView from "@/components/AccountClientView";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function page() {
  const cookieStore = await cookies();

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/me`,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    },
  );

  if (!response.ok) {
    redirect("/login");
  }

  const data = await response.json();
  const user = data.user;

  if (!user) redirect("/login");

  const sanitizedUser = JSON.parse(JSON.stringify(user));

  return <AccountClientView user={sanitizedUser} />;
}

export default page;
