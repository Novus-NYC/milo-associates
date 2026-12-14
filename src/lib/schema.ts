import { brand, c, ig } from "./content";
import { absolute } from "./url";
export const schema = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: brand,
  location: { "@type": "Place", name: c.hotel, address: c.address },
  openingHours: "Mo-Su 08:00-24:00",
  description: c.listed + ": " + c.hours,
  servesCuisine: "Crêpes",
  sameAs: [ig],
  menu: absolute("/menu"),
};
