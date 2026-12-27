export const sections = [
  { path: "/compte", label: "Vue d’ensemble", icon: "house" },
  { path: "/compte/avatars", label: "Mes avatars", icon: "user-group" },
  { path: "/compte/boutique", label: "Boutique", icon: "bag-shopping" },
  { path: "/compte/achats", label: "Mes achats", icon: "receipt" },
  { path: "/compte/extension", label: "Mon extension", icon: "puzzle-piece" },
  {
    path: "/compte/profil",
    label: "Profil et sécurité",
    icon: "shield-halved",
  },
];
export function destination(value: unknown) {
  if (value === "/compte/abonnement") return "/compte/boutique";
  return sections.find((item) => item.path === value)?.path ?? "/compte";
}
export function authLink(path: string, next: string) {
  return next === "/compte"
    ? path
    : path + "?retour=" + encodeURIComponent(next);
}
