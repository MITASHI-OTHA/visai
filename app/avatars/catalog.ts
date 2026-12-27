export const AVATARS = [
  { id: "nova", name: "Nova", image: "/Nova.png", human: false, priceCents: 0 },
  { id: "onyx", name: "Onyx", image: "/Onyx.png", human: false, priceCents: 0 },
  { id: "luna", name: "Luna", image: "/Luna.png", human: false, priceCents: 0 },
  {
    id: "maya",
    name: "Maya",
    image: "/Maya.png",
    human: true,
    priceCents: 300,
  },
  {
    id: "alex",
    name: "Alex",
    image: "/Alex.png",
    human: true,
    priceCents: 300,
  },
  {
    id: "samir",
    name: "Samir",
    image: "/Samir.png",
    human: true,
    priceCents: 300,
  },
  {
    id: "aisha",
    name: "Aicha",
    image: "/Aisha.png",
    human: true,
    priceCents: 500,
  },
  {
    id: "daniel",
    name: "Daniel",
    image: "/Daniel.png",
    human: true,
    priceCents: 500,
  },
] as const;

export type Avatar = (typeof AVATARS)[number];
export type AvatarId = Avatar["id"];
export const freeAvatars = AVATARS.filter((avatar) => avatar.priceCents === 0);
export const paidAvatars = AVATARS.filter((avatar) => avatar.priceCents > 0);

export function euro(cents: number) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100);
}
