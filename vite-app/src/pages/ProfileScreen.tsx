import { motion } from 'framer-motion';
import BottomNav from '../components/BottomNav';
import TopNav from '../components/TopNav';
import { formatInr } from '../lib/format';
import useGsapScrollReveal from '../hooks/useGsapScrollReveal';

const quickActions = [
  ['Addresses', 'Manage delivery locations', 'location_on'],
  ['Payments', 'Saved UPI and cards', 'credit_card'],
  ['Notifications', 'Order and offer updates', 'notifications'],
  ['Rewards', 'Points and discounts', 'redeem']
];

export default function ProfileScreen() {
  const revealRef = useGsapScrollReveal<HTMLDivElement>();

  return (
    <div className="min-h-screen bg-background font-body text-on-surface selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      <TopNav title="Profile" showBack />

      <main ref={revealRef} className="mx-auto max-w-6xl px-4 pb-32 pt-24 md:px-8 md:pt-28">
        <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div data-reveal className="rounded-[2rem] border border-secondary/10 bg-white p-6 text-center shadow-[0_18px_48px_rgba(61,43,31,0.08)] lg:text-left">
            <div className="mx-auto flex h-28 w-28 items-center justify-center overflow-hidden rounded-[2rem] bg-surface-container-highest shadow-sm lg:mx-0">
              <img
                alt="Chef Neha Sinha"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPyb5WdLcGX40U1LSWSAe-nhxOqix46peuc8Nr_PB5dErA-udkqLWApefoN1SZW4l9cPUNyBJDbhUs4MCkZb1vxoFVvj9BbsFBWORLGdqqBtV8mOsqeMwG2uT392cXRxJYl8n7aY5-o5HyvReFk3LJc3oZFoYDcKJN3o8TepLFfInzWbmEpnYiMUeUI0sYhtyuKuK441FxXv1KqqqeMjtZQmh24r8tIbyLm-KkSL-RSHyBvf1HfLF4Y_-JRSRBLFk4-rAHxrDlVHo"
              />
            </div>
            <h2 className="mt-5 font-headline text-4xl font-black tracking-tight text-primary">Chef Neha Sinha</h2>
            <p className="mt-2 text-sm text-on-surface-variant">Preferred member since March 12, 2024</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {[
                ['42', 'Orders placed'],
                [formatInr(18400), 'Total spent'],
                ['Premium', 'Member tier']
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-surface-container-low px-4 py-4 text-center lg:text-left">
                  <p className="text-2xl font-black tracking-tight text-primary">{value}</p>
                  <p className="mt-1 text-[10px] font-black uppercase tracking-[0.18em] text-secondary/60">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <section data-reveal className="rounded-[2rem] border border-secondary/10 bg-[linear-gradient(135deg,#fffaf3_0%,#f3e4d0_100%)] p-6 shadow-sm">
              <h3 className="font-headline text-3xl font-black tracking-tight text-primary">Account shortcuts</h3>
              <p className="mt-2 text-sm leading-7 text-on-surface-variant">
                The profile should help users finish tasks quickly, not wander through unclear options.
              </p>
            </section>

            <div className="grid gap-4 md:grid-cols-2">
              {quickActions.map(([title, desc, icon]) => (
                <motion.article
                  key={title}
                  data-reveal
                  whileHover={{ y: -3 }}
                  className="rounded-[2rem] border border-secondary/10 bg-white p-5 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-surface-container-low text-secondary">
                    <span className="material-symbols-outlined">{icon}</span>
                  </div>
                  <h4 className="mt-4 font-headline text-2xl font-black tracking-tight text-primary">{title}</h4>
                  <p className="mt-2 text-sm leading-7 text-on-surface-variant">{desc}</p>
                </motion.article>
              ))}
            </div>

            <section data-reveal className="rounded-[2rem] bg-primary p-6 text-white shadow-[0_24px_60px_rgba(38,23,12,0.2)]">
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-white/60">Weekend workshop</p>
              <h3 className="mt-2 font-headline text-3xl font-black tracking-tight">Master the heritage sourdough</h3>
              <p className="mt-3 max-w-xl text-sm leading-7 text-white/75">
                Learning offers are still present, but the page keeps profile actions and support choices more obvious than promotions.
              </p>
              <button className="mt-5 rounded-full bg-[#f6b85d] px-6 py-3 text-[10px] font-black uppercase tracking-[0.22em] text-primary">
                Reserve a seat
              </button>
            </section>
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
