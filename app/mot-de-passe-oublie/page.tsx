import AuthScreen, { type AuthProps } from "../auth/screen";
export const metadata = { title: "Mot de passe oublié · Visai" };
export default function Page(props: AuthProps) {
  return <AuthScreen {...props} mode="mot-de-passe-oublie" />;
}
