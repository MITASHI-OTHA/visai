import AuthScreen, { type AuthProps } from "../auth/screen";
export const metadata = { title: "Créer un compte · Visai" };
export default function Page(props: AuthProps) {
  return <AuthScreen {...props} mode="inscription" />;
}
