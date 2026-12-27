"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { destination } from "./paths";

// Navigation de développement uniquement. Aucun identifiant ni droit lié à ce cookie.
export async function preview(next: string) {
  if (process.env.NODE_ENV !== "development") redirect("/connexion");
  const jar = await cookies();
  jar.set("visai-preview", "open", {
    httpOnly: true,
    sameSite: "strict",
    path: "/",
    maxAge: 1800,
  });
  redirect(destination(next));
}
export async function logout() {
  (await cookies()).delete("visai-preview");
  redirect("/connexion");
}
