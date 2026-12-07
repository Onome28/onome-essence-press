/* ==========================================================
   ONOME ESSENCE PRESS — menu, shop and venue content
   Edit names, prices and descriptions here. Prices are in
   whole naira (₦). This file is shared by the browser and the
   server-side checkout, so the server charges exactly these prices.
   ========================================================== */

/* ---------- Venue details (shown in the Visit section) ----------
   TODO before launch: replace the placeholder values below. */
export const venue = {
  address: '[YOUR ADDRESS]',
  hours: '[OPENING HOURS]',
  phoneDisplay: '0907 947 6212',
  phoneHref: '+2349079476212',
  email: 'favourogenekokoaye@gmail.com',
  instagram: 'OnomeGrill',
  instagramUrl: 'https://www.instagram.com/OnomeGrill'
};

/* ---------- Pressed tonight ----------
   price: null shows "Ask at the bar" until you set a price. */
export const drinks = [
  {
    name: 'Blood Moon',
    spirit: 'Tequila',
    price: null,
    flavour: 'Blood orange & cassis',
    color: 'Sunset ember',
    hex: '#C9452F',
    notes: 'Pressed blood orange over blanco tequila, sinking into a deep cassis base. Finished with a dried orange wheel.',
    profile: 'Juicy · Layered',
    img: 'images/blood-moon.svg',
    alt: 'Tall glass fading from orange to deep red with a dried orange wheel'
  },
  {
    name: 'Salted Grapefruit',
    spirit: 'Gin',
    price: null,
    flavour: 'Pink grapefruit & sea salt',
    color: 'Grapefruit pink',
    hex: '#F08A6C',
    notes: 'Fresh-pressed pink grapefruit and dry gin over ice, in a glass rimmed with spiced salt and a ribbon of peel.',
    profile: 'Tart · Savoury',
    img: 'images/salted-grapefruit.jpg',
    alt: 'Pink grapefruit cocktail with a spiced salt rim beside half a grapefruit'
  },
  {
    name: 'Basil Smash',
    spirit: 'Rum',
    price: null,
    flavour: 'Sweet basil & lemon',
    color: 'Basil gold',
    hex: '#C9D46A',
    notes: 'Muddled basil, pressed lemon and light rum over crushed ice, crowned with a fresh basil sprig.',
    profile: 'Herbal · Bright',
    img: 'images/basil-smash.jpg',
    alt: 'Pale green cocktail in a ribbed glass with crushed ice and basil leaves'
  },
  {
    name: 'Blush Cooler',
    spirit: 'Zero-proof',
    price: null,
    flavour: 'Hibiscus & white peach',
    color: 'Blush peach',
    hex: '#F3C1A4',
    notes: 'White peach essence lengthened with soda, a float of hibiscus on top. All of the flavour, none of the spirit.',
    profile: 'Floral · Soft',
    img: 'images/blush-cooler.jpg',
    alt: 'Tall peach cocktail with a pink hibiscus layer on top and a large ice cube'
  }
];

export const spirits = ['All', 'Gin', 'Tequila', 'Rum', 'Zero-proof'];

/* ---------- The classics ---------- */
export const classics = [
  { name: 'Mojito',          ing: 'White rum, pressed lime, fresh mint, sugar, soda',  color: 'Mint green',      hex: '#CFE3A4', price: 9000 },
  { name: 'Margarita',       ing: 'Tequila, orange liqueur, pressed lime, salt rim',   color: 'Pale lime',       hex: '#E3E09A', price: 10000 },
  { name: 'Cosmopolitan',    ing: 'Vodka, orange liqueur, cranberry, pressed lime',    color: 'Cranberry pink',  hex: '#E0566E', price: 11000 },
  { name: 'Piña Colada',     ing: 'Rum, pressed pineapple, coconut cream',             color: 'Coconut cream',   hex: '#F3E6C4', price: 10500 },
  { name: 'Daiquiri',        ing: 'White rum, pressed lime, sugar',                    color: 'Pale citrus',     hex: '#EEE8B8', price: 8500 },
  { name: 'Tom Collins',     ing: 'Gin, pressed lemon, sugar, soda',                   color: 'Sparkling clear', hex: '#ECEBD6', price: 7500 },
  { name: 'Tequila Sunrise', ing: 'Tequila, pressed orange, grenadine',                color: 'Sunrise orange',  hex: '#F08A3A', price: 9500 },
  { name: 'Old Fashioned',   ing: 'Bourbon or rye, sugar, bitters, orange peel',       color: 'Amber',           hex: '#B8661F', price: 13000 },
  { name: 'Negroni',         ing: 'Gin, red bitter aperitivo, sweet vermouth',         color: 'Ruby red',        hex: '#B5232F', price: 12500 },
  { name: 'Manhattan',       ing: 'Rye whiskey, sweet vermouth, bitters, cherry',      color: 'Mahogany',        hex: '#8E2F22', price: 14000 },
  { name: 'Martini',         ing: 'Gin or vodka, dry vermouth, olive or twist',        color: 'Crystal clear',   hex: '#E6ECEE', price: 15000 },
  { name: 'Whiskey Sour',    ing: 'Whiskey, pressed lemon, sugar, optional egg white', color: 'Golden',          hex: '#E3A64B', price: 12000 }
];

/* ---------- Shop essences (these can be bought online) ----------
   size: bottle size text, or '' to hide the line. */
export const essences = [
  {
    id: 'bo',
    name: 'Blood Orange & Cassis',
    flavour: 'Blood orange & blackcurrant',
    color: 'Sunset ember',
    hex: '#C9452F',
    price: 9000,
    size: '',
    serve: 'Blood Moon',
    desc: 'Juicy, deep and a little tart. Layer it under tequila and soda for a sunset in a glass.',
    img: 'images/blood-moon.svg',
    alt: 'Blood Moon cocktail made with the blood orange essence'
  },
  {
    id: 'gf',
    name: 'Pink Grapefruit Cordial',
    flavour: 'Pink grapefruit & sea salt',
    color: 'Grapefruit pink',
    hex: '#F08A6C',
    price: 10000,
    size: '',
    serve: 'Salted Grapefruit',
    desc: 'Bright, bitter-sweet and lightly salted. Made for gin, tequila or a long soda.',
    img: 'images/salted-grapefruit.jpg',
    alt: 'Salted Grapefruit cocktail made with the grapefruit cordial'
  },
  {
    id: 'ba',
    name: 'Basil & Lemon Syrup',
    flavour: 'Sweet basil & lemon',
    color: 'Basil gold',
    hex: '#C9D46A',
    price: 8500,
    size: '',
    serve: 'Basil Smash',
    desc: 'Green, fresh and zesty. Shake with rum or gin, or top with sparkling water.',
    img: 'images/basil-smash.jpg',
    alt: 'Basil Smash cocktail made with the basil syrup'
  },
  {
    id: 'hp',
    name: 'Hibiscus & Peach Cordial',
    flavour: 'Hibiscus & white peach',
    color: 'Blush peach',
    hex: '#F3C1A4',
    price: 7500,
    size: '',
    serve: 'Blush Cooler',
    desc: 'Soft, floral and blush-pink. Lovely with soda for a zero-proof cooler.',
    img: 'images/blush-cooler.jpg',
    alt: 'Blush Cooler made with the hibiscus and peach cordial'
  }
];

/* Journal teasers. Plain text for now: no links until stories exist. */
export const stories = [
  { kicker: 'Technique', title: 'Why we never heat a citrus essence' },
  { kicker: 'At home', title: 'Five builds for one bottle of hibiscus cordial' },
  { kicker: 'Seasonal', title: "What's coming off the press this winter" }
];
