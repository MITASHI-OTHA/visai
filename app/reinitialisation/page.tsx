import AuthScreen, { type AuthProps } from "../auth/screen";
export const metadata = { title: "Nouveau mot de passe · Visai" };
export default function Page(props: AuthProps) {
  return <AuthScreen {...props} mode="reinitialisation" />;
}
