/* ==========================================================================
   AMMI — Editable content data
   Update prices, hours, offers, menu items and testimonials here.
   All placeholder prices are in INR (₹) and clearly marked as editable.
   ========================================================================== */

const RESTAURANT = {
  name: "AMMI",
  nameTamil: "அம்மி",
  tagline: "From Our Ammi to Your Table",
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  email: "hello@ammirestaurant.com",
  address: "42 Kamaraj Salai, Nungambakkam, Chennai, Tamil Nadu 600034",
  hours: [
    { day: "Monday – Friday", time: "11:00 AM – 3:30 PM, 7:00 PM – 11:00 PM" },
    { day: "Saturday – Sunday", time: "10:30 AM – 11:30 PM (Continuous)" },
  ],
};

/* Menu categories shown as filter chips on the Menu page */
const MENU_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "breakfast", label: "Breakfast" },
  { id: "starters", label: "Starters" },
  { id: "meals", label: "Traditional Meals" },
  { id: "nonveg", label: "Non-Vegetarian" },
  { id: "breads-rice", label: "Breads & Rice" },
  { id: "desserts", label: "Desserts" },
  { id: "beverages", label: "Beverages" },
];

/* Each item: name, Tamil name (optional), description, price (INR, editable placeholder),
   veg: true/false, spice: 0-3, category (matches MENU_CATEGORIES id), allergens (optional) */
const MENU_ITEMS = [
  // Breakfast
  { name: "Idli", nameTa: "இட்லி", desc: "Steamed rice cakes, served with sambar and coconut chutney.", price: 120, veg: true, spice: 0, category: "breakfast" },
  { name: "Medhu Vadai", nameTa: "மெது வடை", desc: "Crisp lentil doughnuts with a soft, spiced centre.", price: 130, veg: true, spice: 1, category: "breakfast" },
  { name: "Ghee Roast Dosa", nameTa: "நெய் ரோஸ்ட்", desc: "Fermented rice crepe, brushed with clarified butter, cooked to a crisp.", price: 170, veg: true, spice: 0, category: "breakfast" },
  { name: "Masala Dosa", nameTa: "மசாலா தோசை", desc: "Golden crepe filled with a lightly spiced potato masala.", price: 180, veg: true, spice: 1, category: "breakfast" },
  { name: "Pongal", nameTa: "பொங்கல்", desc: "Rice and moong dal simmered with pepper, cumin and cashew, finished with ghee.", price: 140, veg: true, spice: 0, category: "breakfast" },
  { name: "Paniyaram", nameTa: "பணியாரம்", desc: "Bite-sized fermented batter dumplings, pan-roasted with mustard and curry leaf.", price: 150, veg: true, spice: 0, category: "breakfast", allergens: "Contains urad dal" },

  // Starters
  { name: "Sundal", nameTa: "சுண்டல்", desc: "Steamed chickpeas tossed with coconut, mustard and curry leaf.", price: 160, veg: true, spice: 1, category: "starters" },
  { name: "Vegetable Bajji", desc: "Sliced vegetables in a spiced gram-flour batter, fried till golden.", price: 190, veg: true, spice: 1, category: "starters" },
  { name: "Mysore Bonda", desc: "Fluffy fritters of seasoned urad batter, deep-fried and served hot.", price: 170, veg: true, spice: 1, category: "starters" },
  { name: "Pepper Chicken Dry", nameTa: "மிளகு கோழி", desc: "Chettinad-style chicken tossed in cracked pepper and curry leaf.", price: 340, veg: false, spice: 3, category: "starters" },
  { name: "Fish Fry", nameTa: "மீன் வறுவல்", desc: "Coastal-spiced fish, shallow fried in gingelly oil.", price: 380, veg: false, spice: 2, category: "starters", allergens: "Contains fish" },

  // Traditional Meals
  { name: "Banana Leaf Grand Meals", nameTa: "வாழை இலை சாப்பாடு", desc: "Rice with sambar, rasam, kootu, poriyal, curd and payasam — served the traditional way.", price: 420, veg: true, spice: 1, category: "meals" },
  { name: "South Indian Sambar Rice", desc: "Steamed rice with lentil and vegetable sambar, ghee and appalam.", price: 220, veg: true, spice: 1, category: "meals" },
  { name: "Rasam Rice", nameTa: "ரசம் சாதம்", desc: "Peppery tamarind broth over steamed rice, finished with ghee.", price: 190, veg: true, spice: 1, category: "meals" },
  { name: "Kara Kuzhambu", nameTa: "காரக்குழம்பு", desc: "Tangy tamarind gravy with roasted spices and shallots.", price: 210, veg: true, spice: 2, category: "meals" },
  { name: "Curd Rice", nameTa: "தயிர் சாதம்", desc: "Cooling yoghurt rice tempered with mustard, curry leaf and pomegranate.", price: 170, veg: true, spice: 0, category: "meals" },

  // Non-Vegetarian
  { name: "Chettinad Chicken Curry", nameTa: "செட்டிநாடு கோழி குழம்பு", desc: "Slow-cooked chicken in a roasted Chettinad spice blend.", price: 360, veg: false, spice: 3, category: "nonveg" },
  { name: "Mutton Kuzhambu", nameTa: "மட்டன் குழம்பு", desc: "Country-style mutton gravy, simmered for hours with fresh masala.", price: 460, veg: false, spice: 2, category: "nonveg" },
  { name: "Kari Dosai", desc: "Crisp dosa layered with a flavourful minced-meat masala.", price: 260, veg: false, spice: 2, category: "nonveg" },
  { name: "Country Chicken Roast", desc: "Free-range chicken roasted in a dry, aromatic masala.", price: 400, veg: false, spice: 2, category: "nonveg" },

  // Breads & Rice
  { name: "Parotta", nameTa: "பரோட்டா", desc: "Layered, flaky flatbread, hand-flattened and pan-toasted.", price: 60, veg: true, spice: 0, category: "breads-rice" },
  { name: "Idiyappam", nameTa: "இடியாப்பம்", desc: "Steamed rice-noodle nests, served with coconut milk stew.", price: 150, veg: true, spice: 0, category: "breads-rice" },
  { name: "Seeraga Samba Biryani", desc: "Fragrant short-grain rice biryani layered with slow-cooked mutton.", price: 380, veg: false, spice: 2, category: "breads-rice" },
  { name: "Vegetable Biryani", desc: "Seasonal vegetables and seeraga samba rice, cooked dum-style.", price: 280, veg: true, spice: 1, category: "breads-rice" },

  // Desserts
  { name: "Elaneer Payasam", nameTa: "இளநீர் பாயசம்", desc: "Chilled tender-coconut and milk pudding, delicately sweetened.", price: 160, veg: true, spice: 0, category: "desserts" },
  { name: "Ada Pradhaman", desc: "Rice-flake and jaggery payasam, simmered in coconut milk.", price: 170, veg: true, spice: 0, category: "desserts" },
  { name: "Palkova", nameTa: "பால்கோவா", desc: "Slow-reduced milk sweet, finished with cardamom.", price: 140, veg: true, spice: 0, category: "desserts" },

  // Beverages
  { name: "Filter Coffee", nameTa: "காபி", desc: "Freshly brewed South Indian filter coffee, served in the traditional davara-tumbler.", price: 90, veg: true, spice: 0, category: "beverages" },
  { name: "Nannari Sherbet", desc: "Cooling sarsaparilla-root sherbet, a village-style summer favourite.", price: 110, veg: true, spice: 0, category: "beverages" },
  { name: "Buttermilk", nameTa: "மோர்", desc: "Spiced yoghurt buttermilk with curry leaf and ginger.", price: 80, veg: true, spice: 0, category: "beverages" },
];

/* Editable homepage offers — remove or update as real promotions change */
const OFFERS = [
  { tag: "திங்கள் – வெள்ளி", title: "Weekday Lunch", desc: "Traditional banana-leaf meals at a special weekday price, served 11:30 AM – 3:00 PM." },
  { tag: "குடும்பம்", title: "Family Feast", desc: "A curated combination platter designed for four, at a considerate price." },
  { tag: "மாணவர்", title: "Student Special", desc: "Affordable selected meals for students with valid ID, weekdays only." },
  { tag: "பிறந்தநாள்", title: "Birthday Treat", desc: "A complimentary dessert for the celebrant when dining with us on their birthday." },
  { tag: "வார இறுதி", title: "Weekend Virundhu", desc: "An expanded traditional weekend menu, available Saturday and Sunday." },
  { tag: "தனியார்", title: "Private Dining Offer", desc: "Special group pricing for private dining bookings of 10 or more guests." },
];

/* Editable testimonials — clearly sample/placeholder content */
const TESTIMONIALS = [
  { name: "Priya R.", text: "The banana leaf meal took me straight back to my grandmother's kitchen in Thanjavur. Every dish was cooked with real care." },
  { name: "Arjun K.", text: "The Chettinad chicken is unlike anything else in the city — properly roasted spices, not just chilli powder heat." },
  { name: "Meena S.", text: "Filter coffee served the right way, in a davara and tumbler. Small detail, but it says a lot about this place." },
  { name: "Karthik V.", text: "Booked a family gathering here and the private dining team made the whole evening effortless." },
  { name: "Divya N.", text: "Loved the ambience — it feels like a proper Tamil home, not a themed restaurant." },
];

/* Signature dishes featured on the homepage */
const SIGNATURES = [
  { name: "Banana Leaf Grand Meals", desc: "The complete traditional spread — nine dishes, one leaf.", price: "₹420", img: "meal" },
  { name: "Chettinad Chicken", desc: "Slow-roasted in a hand-ground spice blend.", price: "₹360", img: "chicken" },
  { name: "Ghee Roast Dosa", desc: "Crisp, buttery, and finished table-side.", price: "₹170", img: "dosa" },
  { name: "Mutton Kuzhambu", desc: "A country-style gravy, simmered for hours.", price: "₹460", img: "mutton" },
  { name: "Traditional Paniyaram", desc: "Pan-roasted dumplings with mustard and curry leaf.", price: "₹150", img: "paniyaram" },
  { name: "Elaneer Payasam", desc: "Chilled tender-coconut pudding to finish the meal.", price: "₹160", img: "payasam" },
];
