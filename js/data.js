/* ==========================================================
   ONOME ESSENCE PRESS — menu & shop content
   Edit prices, names and descriptions here. The page reads
   everything below; no other file needs to change.
   ========================================================== */

window.ONOME = {
  /* ---------- Pressed tonight ---------- */
  drinks: [
    {
      name: 'Blood Moon',
      spirit: 'Tequila',
      price: '[PRICE]',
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
      price: '[PRICE]',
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
      price: '[PRICE]',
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
      price: '[PRICE]',
      flavour: 'Hibiscus & white peach',
      color: 'Blush peach',
      hex: '#F3C1A4',
      notes: 'White peach essence lengthened with soda, a float of hibiscus on top. All of the flavour, none of the spirit.',
      profile: 'Floral · Soft',
      img: 'images/blush-cooler.jpg',
      alt: 'Tall peach cocktail with a pink hibiscus layer on top and a large ice cube'
    }
  ],

  spirits: ['All', 'Gin', 'Tequila', 'Rum', 'Zero-proof'],

  /* ---------- The classics ---------- */
  classics: [
    { name: 'Mojito',          ing: 'White rum, pressed lime, fresh mint, sugar, soda',  color: 'Mint green',      hex: '#CFE3A4', price: '₦9,000' },
    { name: 'Margarita',       ing: 'Tequila, orange liqueur, pressed lime, salt rim',   color: 'Pale lime',       hex: '#E3E09A', price: '₦10,000' },
    { name: 'Cosmopolitan',    ing: 'Vodka, orange liqueur, cranberry, pressed lime',    color: 'Cranberry pink',  hex: '#E0566E', price: '₦11,000' },
    { name: 'Piña Colada',     ing: 'Rum, pressed pineapple, coconut cream',             color: 'Coconut cream',   hex: '#F3E6C4', price: '₦10,500' },
    { name: 'Daiquiri',        ing: 'White rum, pressed lime, sugar',                    color: 'Pale citrus',     hex: '#EEE8B8', price: '₦8,500' },
    { name: 'Tom Collins',     ing: 'Gin, pressed lemon, sugar, soda',                   color: 'Sparkling clear', hex: '#ECEBD6', price: '₦7,500' },
    { name: 'Tequila Sunrise', ing: 'Tequila, pressed orange, grenadine',                color: 'Sunrise orange',  hex: '#F08A3A', price: '₦9,500' },
    { name: 'Old Fashioned',   ing: 'Bourbon or rye, sugar, bitters, orange peel',       color: 'Amber',           hex: '#B8661F', price: '₦13,000' },
    { name: 'Negroni',         ing: 'Gin, red bitter aperitivo, sweet vermouth',         color: 'Ruby red',        hex: '#B5232F', price: '₦12,500' },
    { name: 'Manhattan',       ing: 'Rye whiskey, sweet vermouth, bitters, cherry',      color: 'Mahogany',        hex: '#8E2F22', price: '₦14,000' },
    { name: 'Martini',         ing: 'Gin or vodka, dry vermouth, olive or twist',        color: 'Crystal clear',   hex: '#E6ECEE', price: '₦15,000' },
    { name: 'Whiskey Sour',    ing: 'Whiskey, pressed lemon, sugar, optional egg white', color: 'Golden',          hex: '#E3A64B', price: '₦12,000' }
  ],

  /* ---------- Shop essences ---------- */
  essences: [
    {
      id: 'bo',
      name: 'Blood Orange & Cassis',
      flavour: 'Blood orange & blackcurrant',
      color: 'Sunset ember',
      hex: '#C9452F',
      price: '₦9,000',
      size: '[BOTTLE SIZE]',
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
      price: '₦10,000',
      size: '[BOTTLE SIZE]',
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
      price: '₦8,500',
      size: '[BOTTLE SIZE]',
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
      price: '₦7,500',
      size: '[BOTTLE SIZE]',
      serve: 'Blush Cooler',
      desc: 'Soft, floral and blush-pink. Lovely with soda for a zero-proof cooler.',
      img: 'images/blush-cooler.jpg',
      alt: 'Blush Cooler made with the hibiscus and peach cordial'
    }
  ]
};
