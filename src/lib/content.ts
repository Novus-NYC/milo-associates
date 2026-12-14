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
  open: "Menu",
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
  prices: "Prices from the TWA Hotel Food Hall menu",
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
  address: "One Idlewild Drive, New York, NY 11430",
  pdf: "https://www.twahotel.com/sites/default/files/2023-12/TWA%20Hotel%20Cr%C3%AApes%20Your%20Way%20Menu.pdf",
  pdfLabel: "Hotel menu (PDF)",
  follow: "Follow @crepes_your_way for where the truck is.",
  owner: "Lorenzo Magliulo",
  story:
    "Lorenzo Magliulo founded Crêpes Your Way and I'll top that! On his family’s pastel truck, one window serves both made-to-order crêpes and soft serve.",
  about: "Two brands. One truck.",
  map: "Open in Google Maps",

  food: "crêpes",

  top: "Back to menu",
  partyHint:
    "Include the event date, neighborhood and estimated guest count so Lorenzo can discuss your plans.",
  menuTitle: "The menu",
  truckFood:
    "The truck also serves soft serve, sundaes and shakes. Ask about the selection and prices for your event. The prices above apply only at JFK.",
  phone: "(718) 551-1502",
  email: "[ASK OWNER: confirmed email]",
  bio: "[ASK OWNER: exact founding year and family roles]",
  schedule: "[ASK OWNER: truck schedule and regular stops]",
  truckMenu: "[ASK OWNER: current truck prices and any additional items]",
  confirm: "[ASK OWNER: confirm current JFK counter operation]",
  hello:
    "Crêpes Your Way was inspired by the idea that everyone should enjoy their favorite flavors their way.",
  logo: "[ASK OWNER: vector or high-res logo]",
  personal:
    "I’m a self-taught cook who learned through years of hands-on experience in the food business.",
  locations:
    "Find us at the TWA Hotel Food Hall at JFK, or look for the truck at street fairs, parties and corporate events in Queens and beyond.",
  steps: [
    "Take the AirTrain to Terminal 5/6.",
    "Go up to Level 3 and follow the corridor to JetBlue baggage claim.",
    "Downstairs, look for the hotel elevator on the far right.",
  ],
  vehicle:
    "The pastel Crêpes Your Way truck with a sprinkle cone and a plane overhead",
  missing: "This page drove off.",
  error: "404",
  missingTitle: "Page not found",
  missingDetail:
    "The link may be old or mistyped. The menu and directions are still right here.",
  partyTypes:
    "Street fairs, parties and corporate events in Queens and beyond.",
  favorite: "Lorenzo’s favorite",
  favoriteName: "Strawberry banana Nutella",
  selections: [
    "Grilled chicken with Swiss and honey mustard",
    "Strawberry banana Nutella",
    "Oreo with banana and chocolate chips",
    "S’mores with marshmallow and graham crackers",
  ],
  call: "Call the truck",
  tel: "tel:+17185511502",
  photos: {
    lorenzo: [
      "lorenzo.jpeg",
      1024,
      1024,
      "Lorenzo Magliulo, founder of Crêpes Your Way",
    ],
    strawberry: [
      "strawberry.jpg",
      500,
      500,
      "Folded crêpe filled with strawberries, banana and chocolate hazelnut spread",
    ],
    oreo: [
      "oreo.jpg",
      500,
      500,
      "Banana slices, cookie crumbs and chocolate chips in a folded crêpe",
    ],
    banana: [
      "banana.jpg",
      500,
      500,
      "Banana and chocolate crêpe dusted with powdered sugar",
    ],
    front: [
      "ig-2023-05-21.jpg",
      640,
      640,
      "The truck parked by storefronts with We Do Parties! across its windshield",
    ],
    close: [
      "ig-2023-05-24-truck-close.jpg",
      512,
      640,
      "The illustrated cone menu and serving window on the pastel truck",
    ],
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

export const newTab = " (opens in a new tab)";
export const titles = {
  home: "Sweet and savory crêpes in Queens",
  menu: "TWA Hotel Food Hall crêpe menu",
  about: "Lorenzo’s crêpes and soft serve truck",
  visit: "Crêpes at JFK Airport, TWA Hotel Food Hall",
  contact: "Party and corporate event inquiries",
};
