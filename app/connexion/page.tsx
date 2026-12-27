import AuthScreen, { type AuthProps } from "../auth/screen";
export const metadata = { title: "Connexion · Visai" };
export default function Page(props: AuthProps) {
  return <AuthScreen {...props} mode="connexion" />;
}
