import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { NotesApp } from "@/components/notes-app";

export default async function NotesPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return <NotesApp name={session.user.name || session.user.email || "Writer"} />;
}
