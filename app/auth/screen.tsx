import AuthForm, { type Mode } from "./form";
import { destination } from "./paths";
export type AuthProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
export default async function AuthScreen({
  mode,
  searchParams,
}: AuthProps & { mode: Mode }) {
  const params = await searchParams;
  return (
    <main className="portal access">
      <div className="access-box">
        <aside className="access-art">
          <div className="art-label">
            <span className="dot" /> Visai pour Chrome
          </div>
          <img src="/Nova.png" alt="Nova, le robot Visai" />
          <div className="art-caption">
            <strong>Nova</strong>
            <span>Avatar gratuit</span>
          </div>
        </aside>
        <AuthForm
          mode={mode}
          next={destination(params.retour)}
          expired={params.session === "expiree"}
          reset={
            params.reset === "ok" && process.env.NODE_ENV === "development"
          }
        />
      </div>
    </main>
  );
}
