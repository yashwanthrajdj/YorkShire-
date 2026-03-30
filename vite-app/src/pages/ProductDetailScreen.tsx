import { useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { formatInr } from '../lib/format';
import useGsapScrollReveal from '../hooks/useGsapScrollReveal';
import { useProducts } from '../context/ProductContext';

type SizeOption = {
  label: string;
  weight: string;
  price: number;
  serves: string;
  note: string;
};

const highlights = [
  { icon: 'spa', title: 'Eggless recipe', detail: 'A soft crumb without using egg' },
  { icon: 'verified', title: 'No preservatives', detail: 'Prepared fresh in small daily batches' },
  { icon: 'local_shipping', title: 'Fast local delivery', detail: 'Usually arrives within 2 hours' }
];

export default function ProductDetailScreen() {
  const { products } = useProducts();
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];

  const dynamicSizeOptions: SizeOption[] = [
    { label: 'Small', weight: 'Half size', price: Math.round(product.price * 0.6), serves: 'Serves 1 to 2', note: 'Good for a quick home treat' },
    { label: 'Classic', weight: 'Standard', price: product.price, serves: 'Serves 3 to 4', note: 'Most popular for family orders' },
    { label: 'Celebration', weight: 'Double size', price: Math.round(product.price * 1.8), serves: 'Serves 6 to 8', note: 'Works well for gifting or gatherings' }
  ];

  const navigate = useNavigate();
  const revealRef = useGsapScrollReveal<HTMLDivElement>();
  const [selectedSize, setSelectedSize] = useState<SizeOption>(dynamicSizeOptions[1]);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);

  const totalPrice = selectedSize.price * quantity;

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <TopNav title="Product" showBack />

      <main ref={revealRef} className="mx-auto max-w-6xl px-4 pb-32 pt-24 md:px-8 md:pt-28">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <section className="space-y-6">
            <div
              data-reveal
              className="overflow-hidden rounded-[2rem] border border-secondary/10 bg-[#efe2d0] shadow-[0_24px_60px_rgba(61,43,31,0.08)]"
            >
              <div className="relative aspect-[4/3]">
                <img
                  className="h-full w-full object-cover"
                  src={product.image}
                  alt={product.name}
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-primary/70 to-transparent p-5 text-white">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/70">{product.tag || 'Popular'}</p>
                    <p className="mt-1 font-headline text-2xl font-black tracking-tight">{product.name}</p>
                  </div>
                  <button
                    onClick={() => setIsFavorite((value) => !value)}
                    className={`flex h-12 w-12 items-center justify-center rounded-full ${
                      isFavorite ? 'bg-red-50 text-red-500' : 'bg-white/85 text-primary'
                    }`}
                    aria-label="Toggle favorite"
                  >
                    <span
                      className="material-symbols-outlined"
                      style={{ fontVariationSettings: isFavorite ? "'FILL' 1" : "'FILL' 0" }}
                    >
                      favorite
                    </span>
                  </button>
                </div>
              </div>
            </div>

            <section data-reveal className="rounded-[2rem] border border-secondary/10 bg-white p-6 shadow-sm md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-primary/6 px-3 py-1 text-sm font-bold text-primary">4.8 rating</span>
                <span className="text-sm text-on-surface-variant">128 reviews</span>
                <span className="text-sm text-on-surface-variant">Most ordered {product.category.toLowerCase()} this week</span>
              </div>

              <h2 className="mt-4 font-headline text-4xl font-black tracking-tight text-primary md:text-5xl">
                {product.name}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-on-surface-variant">
                {product.description}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {highlights.map((item) => (
                  <div key={item.title} className="rounded-[2rem] bg-surface-container-low p-4 ring-1 ring-secondary/8">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-secondary shadow-sm">
                      <span className="material-symbols-outlined">{item.icon}</span>
                    </div>
                    <p className="text-xs font-black uppercase tracking-widest text-primary break-words mt-1">{item.title}</p>
                    <p className="mt-2 text-xs md:text-sm leading-6 text-on-surface-variant">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </section>

          <motion.aside
            data-reveal
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:sticky lg:top-28"
          >
            <div className="space-y-6 rounded-[2rem] border border-secondary/10 bg-white p-6 shadow-[0_24px_60px_rgba(61,43,31,0.08)] md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.28em] text-secondary/60">Pick a size</p>
                  <h3 className="mt-2 font-headline text-2xl font-black tracking-tight text-primary">
                    Choose what fits today
                  </h3>
                </div>
                <div className="rounded-2xl bg-[#fff7ed] px-4 py-3 text-right">
                  <p className="text-[10px] font-black uppercase tracking-[0.18em] text-secondary/60">Starting at</p>
                  <p className="mt-1 text-xl font-black tracking-tight text-primary">{formatInr(dynamicSizeOptions[0].price)}</p>
                </div>
              </div>

              <div className="space-y-3">
                {dynamicSizeOptions.map((option) => {
                  const isSelected = selectedSize.label === option.label;
                  return (
                    <button
                      key={option.label}
                      onClick={() => setSelectedSize(option)}
                      className={`w-full rounded-[2.5rem] border p-4 text-left transition ${
                        isSelected
                          ? 'border-primary bg-primary text-white shadow-lg'
                          : 'border-secondary/10 bg-surface-container-low hover:border-secondary/30 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-black uppercase tracking-[0.16em]">
                            {option.label} - {option.weight}
                          </p>
                          <p className={`mt-1 text-sm ${isSelected ? 'text-white/75' : 'text-on-surface-variant'}`}>
                            {option.serves}
                          </p>
                          <p className={`mt-2 text-xs font-medium ${isSelected ? 'text-white/65' : 'text-secondary/70'}`}>
                            {option.note}
                          </p>
                        </div>
                        <p className="text-xl font-black tracking-tight">{formatInr(option.price)}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[2rem] bg-[#fffaf3] p-5 ring-1 ring-secondary/10">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-secondary/60">Quantity</p>
                    <p className="mt-1 text-sm text-on-surface-variant">Increase if you need more than one box</p>
                  </div>
                  <div className="flex items-center gap-3 rounded-full bg-white p-1 shadow-sm ring-1 ring-secondary/10">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-surface-container-low"
                    >
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span className="w-8 text-center text-lg font-black text-primary">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full text-primary hover:bg-surface-container-low"
                    >
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4 rounded-[2.5rem] bg-primary p-5 text-white shadow-[0_32px_64px_rgba(38,23,12,0.15)]">
                <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[11px] font-black uppercase tracking-[0.18em] text-white/60">You will pay</p>
                    <p className="mt-2 text-4xl font-black tracking-tight">{formatInr(totalPrice)}</p>
                  </div>
                  <div className="text-right text-sm text-white/75">
                    <p>{selectedSize.weight}</p>
                    <p>{selectedSize.serves}</p>
                  </div>
                </div>

                <div className="grid gap-3 text-sm text-white/80 sm:grid-cols-2">
                  <div className="rounded-[2rem] bg-white/8 px-4 py-3">
                    <p className="font-semibold text-white">Earliest slot</p>
                    <p className="mt-1">Within 2 hours</p>
                  </div>
                  <div className="rounded-[2rem] bg-white/8 px-4 py-3">
                    <p className="font-semibold text-white">Payment</p>
                    <p className="mt-1">Cash, UPI, or card</p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/cart')}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#f6b85d] px-5 py-4 text-sm font-black uppercase tracking-[0.24em] text-primary transition-transform hover:scale-[1.01]"
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    shopping_bag
                  </span>
                  Add to cart
                </button>

                <p className="text-center text-xs leading-5 text-white/70">
                  Fresh cake preparation starts right after confirmation so the texture stays at its best.
                </p>
              </div>
            </div>
          </motion.aside>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
