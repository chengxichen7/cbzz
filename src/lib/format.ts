import { site } from "@/config/site";

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: site.currency,
});

/** Format an amount in cents, e.g. 3400 -> "$34.00" */
export function formatMoney(cents: number) {
  return formatter.format(cents / 100);
}

/** Cents -> "34.00" string, as PayPal's API expects */
export function toDecimalString(cents: number) {
  return (cents / 100).toFixed(2);
}
