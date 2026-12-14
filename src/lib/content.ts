export const brand = "Crêpes Your Way";
export const pages = {
  home: [
    "Home",
    "Sweet and savory crêpes at JFK and a pastel food truck serving crêpes and soft serve in Queens and beyond.",
  ],
  menu: [
    "Menu",
    "Explore sweet and savory crêpes, all-day breakfast and dessert at the TWA Hotel Food Hall.",
  ],
  about: [
    "About",
    "Meet Lorenzo Magliulo and the two brands on his pastel truck.",
  ],
  visit: [
    "Visit Us",
    "Find the TWA Hotel Food Hall at JFK or follow the truck in Queens and beyond.",
  ],
  contact: [
    "Contact",
    "Message Crêpes Your Way about parties and corporate events.",
  ],
};
export const routes = Object.entries(pages).map(([key, [name]]) => [
  key === "home" ? "/" : "/" + key,
  name,
]);
export const maps =
  "https://www.google.com/maps/search/?api=1&query=TWA+Hotel%2C+JFK+Airport";
export const ig = "https://www.instagram.com/crepes_your_way/";
export const novus = ["https://novusnyc.org", "Made by Novus"];
export const nav = {
  open: "More",
  close: "Close",
  cta: "Directions",
  href: maps,
};
export const c = {
  tag: "It doesn't",
  get: "get",
  pun: "batter",
  end: "than this.",
  area: "Queens, New York",
  intro:
    "Sweet and savory crêpes at JFK. Crêpes and soft serve from our truck in Queens and beyond.",
  menu: "View menu",
  visit: "Visit us",
  party: "We Do Parties!",
  book: "Ask about parties",
  events:
    "Street fairs, parties and corporate events in Queens and beyond. Send us your date and location on Instagram.",
  handle: "@crepes_your_way",
  message: "Message on Instagram",
  prices: "TWA Hotel Food Hall prices",
  truck: "On the truck",
  cream: "I'll top that!",
  build: "Build it. Eat it. Repeat.",
  combo: "Soft Serve Ice Cream & Delicious Crêpes",
  hotel: "TWA Hotel Food Hall",
  location: "Historic departures hall, TWA Hotel, JFK Airport",
  hours: "Every day 8 AM to midnight",
  listed: "Hours listed by TWA Hotel",
  directions: "https://www.twahotel.com/hotel-information/directions",
  guide: "Hotel directions",
  hall: "https://www.twahotel.com/food-hall",
  transit:
    "Take the AirTrain to Terminal 5/6. For the indoor route, go up to Level 3, follow the corridor to JetBlue baggage claim and look for the hotel elevator on the far right downstairs.",
  address: "One Idlewild Drive, New York, NY 11430",
  pdf: "https://www.twahotel.com/sites/default/files/2023-12/TWA%20Hotel%20Cr%C3%AApes%20Your%20Way%20Menu.pdf",
  pdfLabel: "Hotel menu (PDF)",
  follow: "Follow us on Instagram for truck locations.",
  owner: "Lorenzo Magliulo",
  story:
    "Lorenzo Magliulo owns Crêpes Your Way. Look for the batter bowl and whisk on the door of the pastel truck. At the window you’ll find two brands together, Crêpes Your Way for sweet and savory crêpes and I'll top that! for soft serve.",
  about: "Two brands. One truck.",
  map: "Open Google Maps",
  more: "Full menu",
  food: "crêpes",
  breakfast: "Breakfast & extras",
  top: "Back to menu",
  partyHint:
    "Include the event date, neighborhood and estimated guest count so Lorenzo can discuss your plans.",
  menuTitle: "The menu",
  truckFood: "Nutella Strawberry Banana crêpe and soft serve ice cream",
  phone: "[ASK OWNER: phone number]",
  email: "[ASK OWNER: confirmed email]",
  bio: "[ASK OWNER: founding year, years in business, family involvement and background in his own words]",
  schedule: "[ASK OWNER: truck schedule and regular stops]",
  truckMenu: "[ASK OWNER: full truck menu and prices]",
  confirm: "[ASK OWNER: confirm JFK counter affiliation and hours]",
  hello: "[ASK OWNER: introduction in Lorenzo’s words]",
  photos: {
    side: [
      "ig-2025-07-11-truck-side.jpg",
      624,
      640,
      "The pastel truck’s serving window and giant sprinkle cone",
    ],
    event: [
      "ig-2023-06-03-truck-event.jpg",
      640,
      480,
      "The truck beside street fair tents under green trees",
    ],
    street: [
      "ig-2025-10-12-truck-street.jpg",
      640,
      480,
      "Crêpe flags and a chalkboard beside the truck",
    ],
  },
} as const;

export const labels = { skip: "Skip to content", review: "Owner review" };
