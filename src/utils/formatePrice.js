export function formatePrice(price) {
  if (!price || typeof price.amount !== "number") {
    return "Price unavailable";
  }

  return `${price.amount.toLocaleString("en-US")} ${price.currency}`;
}
