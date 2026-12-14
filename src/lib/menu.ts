export type Row = [string, string, string?, string?];
export const menus: {
  title: string;
  rows: Row[];
  note: string;
  label: string;
}[] = [
  {
    title: "Sweet",
    label: "Toppings",
    rows: [
      [
        "Nutella",
        "$13.75",
        "Nutella Hazelnut Spread, Fresh Strawberries and Bananas",
      ],
      ["Apple Spice", "$13.75", "Fresh Apple Filling, Cinnamon and Caramel"],
      ["Blueberry & Peach", "$13.75", "Fresh Blueberries and Georgia Peaches"],
      [
        "Peanut Butter",
        "$13.75",
        "Chocolate Chips, Peanut Butter and Banana",
        "Substitute White or Dark Chocolate Chips +$1",
      ],
      [
        "S’mores",
        "$13.75",
        "Chocolate Chips, Graham Crackers and Marshmallow",
        "Substitute White or Dark Chocolate Chips +$1",
      ],
      [
        "Red Raspberry Chocolate",
        "$13.75",
        "Chocolate Chips and Fresh Red Raspberries",
        "Substitute White or Dark Chocolate Chips +$1",
      ],
      [
        "Oreo",
        "$13.75",
        "Oreo Cookies, Banana, Chocolate Syrup and White Chocolate Chips",
        "Substitute Milk or Dark Chocolate Chips +$1",
      ],
    ],
    note: "Nutella, Caramel, Chocolate Syrup, Peanut Butter",
  },
  {
    title: "Savory",
    label: "Dressings & Sauces",
    rows: [
      ["JFK", "$13.75", "Grilled Chicken, Swiss Cheese and Honey Mustard"],
      [
        "Veggie Dreams",
        "$13.75",
        "CHOOSE ONE:\nSautéed Spinach and Feta Cheese\nSautéed Mushrooms and Shredded Swiss Cheese\nSautéed Spinach and Mushrooms",
        "Add Cheese +$2",
      ],
      [
        "Chicken Cutlet Parmesan",
        "$13.75",
        "Baked Chicken, Mozzarella and Italian Tomato Sauce",
      ],
      [
        "Seafood Lover",
        "$18.75",
        "Shrimp Scampi and Spinach",
        "Add Mushrooms +$1",
      ],
      ["Italian", "$15.75", "Prosciutto and Fresh Mozzarella", "Add Pesto +$1"],
      ["Terminal 5", "$13.75", "Turkey, Provolone Cheese and Ranch Dressing"],
      ["Pizza", "$13.75", "Homemade Pizza Sauce and Mozzarella"],
      [
        "Bacon Lover",
        "$13.75",
        "Bacon and Three-Cheese Mexican Blend",
        "Substitute Turkey Bacon +$2",
      ],
      ["All American", "$13.75", "Ham and American Cheese"],
      ["Three Cheese", "$13.75", "Cheddar, Monterey Jack and Mozzarella"],
    ],
    note: "Buffalo Sauce · Barbecue Sauce · Honey Mustard Sauce · Ranch Dressing · Italian Dressing",
  },
];
export const extra = {
  title: "Breakfast Served All Day",
  rows: [
    ["Waffles", "$13.75"],
    ["Pancakes", "$11.75"],
    ["French Toast", "$13.75"],
  ] as Row[],
  note: "Gluten-Free and Vegan Crêpe, Waffle and Pancake Mix Available +$2",
  dessert: "Dessert",
  cannoli: "Italian Cannoli",
  price: "$6",
  drinks: "Coffee and Tea Served All Day",
};

export const categories = [
  ["Sweet", "Sweet"],
  ["Savory", "Savory"],
  ["breakfast", "Breakfast"],
  ["dessert", "Dessert"],
  ["drinks", "Drinks"],
  ["truck", "Truck"],
] as const;
export const groupLabel = "Menu categories";
