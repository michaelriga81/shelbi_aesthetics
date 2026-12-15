import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Check, Gift, Sparkles } from "lucide-react";

const BOOKING_URL = "https://shelbiaesthetics.myaestheticrecord.com/online-booking";

const glowIncludes = [
  "Personalized skin consultation",
  "Advanced skin analysis",
  "Customized microneedling treatment with a skin booster",
  "ExoBlanc post-treatment skincare gift (spray)",
  "Personalized 90-day skin plan",
  "$50 credit toward your next treatment of $400 or more",
];

const laserSpecials = [
  { name: "BBL / Nano Laser Peel", price: 850, note: "Face & Neck" },
  { name: "BBL / Halo", price: 1650, note: "Add neck +$500" },
  { name: "Tribrid", price: 1900, note: "Add neck +$500" },
  { name: "Density", price: 2200, note: "Face & Neck" },
  { name: "Full Facial Balancing", price: 3800 },
];

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export default function Specials({ asPageHeading = false }: { asPageHeading?: boolean }) {
  const Heading = asPageHeading ? motion.h1 : motion.h2;
  return (
    <section id="specials" className="py-24 bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <Heading
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-serif mb-4"
          >
            December Specials
          </Heading>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: "4rem" }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-px bg-pink mx-auto mb-6"
          ></motion.div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/70 max-w-2xl mx-auto text-sm md:text-base"
          >
            Treat your skin this season with our December laser specials, and take home a free Exoblanc skincare piece.
          </motion.p>
        </div>

        {/* Year-round feature offer */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -4 }}
          className="relative max-w-4xl mx-auto mb-12 rounded-3xl border border-gold/60 bg-white/5 p-8 md:p-12 overflow-hidden"
        >
          <div className="animate-float-slow absolute -top-16 -right-16 w-56 h-56 rounded-full bg-gold/20 blur-3xl pointer-events-none"></div>
          <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10 items-center">
            <div className="md:col-span-2 text-center md:text-left">
              <p className="inline-flex items-center gap-2 text-pink text-xs tracking-[0.25em] uppercase mb-4">
                <Sparkles className="w-4 h-4" /> New Patients Only
              </p>
              <h3 className="font-serif text-3xl md:text-4xl mb-3">The Shelbi Glow Experience</h3>
              <p className="font-serif text-5xl text-pink mb-2">$399</p>
              <p className="font-serif italic text-white/80 mb-6">Your first step toward your best skin.</p>
              <motion.a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="btn-shimmer inline-block px-8 py-4 bg-white text-charcoal font-semibold text-sm tracking-widest uppercase hover:bg-pink hover:text-white transition-colors duration-300"
              >
                Book Your Glow
              </motion.a>
            </div>
            <ul className="md:col-span-3 space-y-4">
              {glowIncludes.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                  className="flex items-start gap-3 text-white/90 text-sm md:text-base"
                >
                  <Check className="w-5 h-5 text-pink shrink-0 mt-0.5" />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Christmas gift card special */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto mb-12 rounded-3xl border border-gold/60 bg-white/5 p-8 md:p-10 text-center"
        >
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-3">Merry Christmas</p>
          <h3 className="font-serif text-3xl md:text-4xl mb-6">Christmas Gift Card Special</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
            {[
              { buy: 350, friend: 50 },
              { buy: 450, friend: 75 },
            ].map((o) => (
              <div key={o.buy} className="rounded-2xl border border-white/15 p-6">
                <p className="text-white/70 text-sm">Buy a <span className="font-serif text-3xl text-white align-middle">{usd(o.buy)}</span> gift card</p>
                <p className="text-gold my-1">+</p>
                <p className="font-serif text-2xl text-pink">{usd(o.friend)} gift card for a friend</p>
                <p className="text-gold text-xs tracking-widest uppercase mt-2">On us</p>
              </div>
            ))}
          </div>
          <Link
            to="/shop/gift-cards"
            className="inline-block px-8 py-4 border border-white/70 text-white text-xs tracking-widest uppercase hover:bg-white hover:text-charcoal transition-colors duration-300"
          >
            See Gift Cards
          </Link>
        </motion.div>

        {/* December laser specials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12"
        >
          <p className="text-pink text-xs tracking-[0.25em] uppercase text-center mb-8">December Laser Specials</p>
          <ul className="divide-y divide-white/10">
            {laserSpecials.map((item, i) => (
              <motion.li
                key={item.name}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * i }}
                className="flex items-baseline justify-between gap-6 py-5"
              >
                <div>
                  <h3 className="font-serif text-xl md:text-2xl">{item.name}</h3>
                  {item.note && <p className="text-white/60 text-sm mt-1">{item.note}</p>}
                </div>
                <p className="font-serif text-3xl md:text-4xl text-pink shrink-0">{usd(item.price)}</p>
              </motion.li>
            ))}
          </ul>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-gold/50 bg-gold/10 p-5">
            <Gift className="w-8 h-8 text-gold shrink-0" />
            <div>
              <p className="font-semibold">FREE Exoblanc skincare</p>
              <p className="text-white/80 text-sm">One select piece with any laser special</p>
            </div>
          </div>

          <div className="mt-8 text-center">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shimmer inline-block px-8 py-4 bg-white text-charcoal font-semibold text-sm tracking-widest uppercase hover:bg-pink hover:text-white transition-colors duration-300"
            >
              Book Your Appointment
            </a>
            <p className="text-white/70 text-sm mt-4">
              Or call <a href="tel:+12817573250" className="text-pink hover:underline">281-757-3250</a>
            </p>
          </div>
        </motion.div>

        <p className="text-center text-white/50 text-xs mt-10">
          Offers cannot be combined with any other promotions, discounts, or special offers.
        </p>
      </div>
    </section>
  );
}
