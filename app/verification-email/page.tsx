import AuthScreen, { type AuthProps } from "../auth/screen";
export const metadata = { title: "Vérification e-mail · Visai" };
export default function Page(props: AuthProps) {
  return <AuthScreen {...props} mode="verification-email" />;
}
