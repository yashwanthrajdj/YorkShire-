export type Product = {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  tag?: string;
};

export const products: Product[] = [
  {
    id: 1,
    name: 'Midnight Truffle',
    category: 'Cakes',
    description: '500g - Rich and velvety chocolate truffle cake layered with dark cocoa.',
    price: 1450,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDZNeydEOVpMK_wUoapvZeVizrvgntXkdZb_emDkI5frQif9u1ZT4EbXUoEsIRfF6xM5MgssUr_xWL1cBB4yr-6dHJDsG9Q8-9lKLnXMzf9ZQAcZ-mlwF4ABD70EeMq5W68T4asX_8GVrrcVxqFrXeawv395jfXhku5xoxBZsWFUonCN9KyAWBptg4hvB-gz5flu93aj3p34YfIjdbHXkd02_XDKtNuQTfo_NLvKpqX1R8331NpcPWp0C-GgUQ2mKumqhJW9akEdv0',
    tag: 'Bestseller'
  },
  {
    id: 2,
    name: 'Country Sourdough',
    category: 'Breads',
    description: '800g - 24 hour fermented authentic sourdough bread.',
    price: 420,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBvfLXDGlp_Ns1Jb6OXuA4FQeewMnmhlgmEO_n3nYbH3RlO0sB8_DLskfESDnCcND34YaSYGLCIFiJ7EkLSRQYF3wZo89XU01Y4DnOoYFfWtb1i6dRkixmWq3wpDg3tnoPoOGQPR1uirCB2xvXz_ljau8dG_6lmt3ZLmCbgsE_HETTOBJA5_yG8kmEoUvY3EkliSS68Ot4oN2t6g4ga6o9upPLVFTzuHIeIIwu5dRqyWYycrwTUfg8Iwpya93bO2DcHecFDZjmQqHQ',
    tag: 'Fresh'
  },
  {
    id: 3,
    name: 'Parisian Macarons',
    category: 'Cookies',
    description: '6 pieces - Pistachio and rose flavored elegant macarons.',
    price: 560,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCgr5XoCydahVwdvzuW_7uJyBMdAdysh0fDCHpQrotyJ-aMZ220K42oNulJ4DvLMW9FqzjAFuvG5prh3Wrd9rm_X__RNsohSboGPARhdTfmUNzHmAIeYb7nfb4AG5aMYIhWW0BtqOTabLB1oYsQQL1P4LZpoHYYBOXzHdObBX4_GMLCnhmpIb-2af80eUtDSmuPxGMZXlrwHdp5_2NGfcCzGhgcLcdZLwU4Y-qKbqQh-6eRFJyL81KsTtrZpSsCbeG6VA7UDowL-0',
    tag: 'Popular'
  },
  {
    id: 4,
    name: 'Butter Croissant',
    category: 'Pastries',
    description: '150g - Flaky, golden, and heavily butter laminated.',
    price: 180,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCZYDcWdssNtV-sgGw-K3SiXqXuH3tVUlUSPf8BKTMnrfS_ssyLcgjo0rCN9gd2Sep_FXuzSZumxViOxTWjkUyXHjAAljneybXOaeSpPtkK3Zl4ltsUAFD7EqJqh_JBA-HJvZQtJXcYsue8lCnjwiCkyJQ7BRAuk4FlnisfOP7Fu4vt2MBScYjRXta6HiWX0y7ezVtYGi1AMdNEzT5DfKW-GszaVKVpsxebtQy-DRUIs3vuNaw1IpyU5lhIAe_jYij27IGuE9817Lw',
    tag: 'Hot'
  },
  {
    id: 5,
    name: 'Velvet Muffin',
    category: 'Muffin Cakes',
    description: '200g - Cream cheese topped red velvet muffin.',
    price: 210,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDZNeydEOVpMK_wUoapvZeVizrvgntXkdZb_emDkI5frQif9u1ZT4EbXUoEsIRfF6xM5MgssUr_xWL1cBB4yr-6dHJDsG9Q8-9lKLnXMzf9ZQAcZ-mlwF4ABD70EeMq5W68T4asX_8GVrrcVxqFrXeawv395jfXhku5xoxBZsWFUonCN9KyAWBptg4hvB-gz5flu93aj3p34YfIjdbHXkd02_XDKtNuQTfo_NLvKpqX1R8331NpcPWp0C-GgUQ2mKumqhJW9akEdv0',
    tag: 'Fresh'
  },
  {
    id: 6,
    name: 'Chocolate Chip Cookie',
    category: 'Cookies',
    description: '100g - Double dark chocolate with a sea salt finish.',
    price: 140,
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCgr5XoCydahVwdvzuW_7uJyBMdAdysh0fDCHpQrotyJ-aMZ220K42oNulJ4DvLMW9FqzjAFuvG5prh3Wrd9rm_X__RNsohSboGPARhdTfmUNzHmAIeYb7nfb4AG5aMYIhWW0BtqOTabLB1oYsQQL1P4LZpoHYYBOXzHdObBX4_GMLCnhmpIb-2af80eUtDSmuPxGMZXlrwHdp5_2NGfcCzGhgcLcdZLwU4Y-qKbqQh-6eRFJyL81KsTtrZpSsCbeG6VA7UDowL-0',
    tag: 'Snack'
  }
];
