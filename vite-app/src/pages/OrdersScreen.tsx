import { motion } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { formatInr } from '../lib/format';
import useGsapScrollReveal from '../hooks/useGsapScrollReveal';

const orders = [
  { id: '#YB-8921', date: 'March 28, 2026', status: 'Preparing', eta: 'Arriving in 24 min', items: 'Nanz Butter Cake and Croissants', price: 910, active: true },
  { id: '#YB-8845', date: 'March 24, 2026', status: 'Delivered', eta: 'Delivered successfully', items: 'Cookies and tea-time box', price: 640, active: false },
  { id: '#YB-8802', date: 'March 20, 2026', status: 'Completed', eta: 'Picked up from store', items: 'Red Velvet celebration cake', price: 950, active: false }
];

export default function OrdersScreen() {
  const revealRef = useGsapScrollReveal<HTMLDivElement>();

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <TopNav title="Orders" showBack />

      <main ref={revealRef} className="mx-auto max-w-6xl px-4 pb-32 pt-24 md:px-8 md:pt-28">
        <section data-reveal className="mx-auto max-w-3xl text-center">
          <h2 className="font-headline text-4xl font-black tracking-tight text-primary md:text-5xl">
            Everything important is visible at a glance
          </h2>
          <p className="mt-3 text-sm leading-7 text-on-surface-variant md:text-base">
            Each order shows date, status, latest update, and amount in one clean card so users do not have to hunt for the next step.
          </p>
        </section>

        <section className="mx-auto mt-8 grid max-w-4xl gap-5">
          {orders.map((order) => (
            <motion.article
              key={order.id}
              data-reveal
              whileHover={{ y: -3 }}
              className={`rounded-[2rem] border p-6 shadow-[0_18px_48px_rgba(61,43,31,0.08)] ${
                order.active ? 'border-caramel-crust/30 bg-[#fff8ef]' : 'border-secondary/10 bg-white'
              }`}
            >
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-[10px] font-black uppercase tracking-[0.22em] text-secondary/60">{order.id}</p>
                    <span className={`rounded-full px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] ${
                      order.active ? 'bg-primary text-white' : 'bg-surface-container-low text-primary'
                    }`}>
                      {order.status}
                    </span>
                  </div>
                  <h3 className="font-headline text-2xl font-black tracking-tight text-primary">{order.items}</h3>
                  <p className="text-sm text-on-surface-variant">{order.date}</p>
                  <p className="text-sm font-semibold text-secondary">{order.eta}</p>
                </div>

                <div className="flex flex-col items-start gap-3 md:items-end">
                  <p className="text-2xl font-black tracking-tight text-primary">{formatInr(order.price)}</p>
                  <button className="rounded-full bg-primary px-5 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-white shadow-lg transition hover:scale-[1.02]">
                    {order.active ? 'Track order' : 'Reorder'}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </section>

        <section
          data-reveal
          className="mx-auto mt-8 max-w-4xl rounded-[2rem] border border-secondary/10 bg-white px-6 py-8 text-center shadow-sm"
        >
          <h3 className="font-headline text-3xl font-black tracking-tight text-primary">Need help with an order?</h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-on-surface-variant">
            Support, delivery coordination, and custom cake questions should all feel one tap away.
          </p>
          <button className="mt-5 rounded-full bg-[#fff4e7] px-6 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-secondary">
            Contact bakery support
          </button>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
