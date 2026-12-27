import { euro } from "./catalog";
import "./shop.css";

export default function PriceCoin({ cents }: { cents: number }) {
  return (
    <span
      className="price-coin"
      role="img"
      aria-label={euro(cents)}
      title={euro(cents)}
    >
      <span aria-hidden="true">{cents / 100}</span>
    </span>
  );
}
