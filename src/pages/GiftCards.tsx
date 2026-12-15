import { motion } from "motion/react";
import { Gift, ChevronRight } from "lucide-react";

const giftCards = [
  { value: 100, price: 100 },
  { value: 250, price: 250 },
  { value: 300, price: 300, isSpecial: true },
  { value: 400, price: 400 },
  { value: 500, price: 500 },
  { value: 750, price: 750 },
  { value: 1000, price: 1000 },
];

const christmasOffers = [
  { buy: 350, friend: 50 },
  { buy: 450, friend: 75 },
];

const christmasCards = [
  { amount: 250, value: 300, src: "/christmas-gift-card-250.webp", w: 876, h: 565 },
  { amount: 500, value: 600, src: "/christmas-gift-card-500.webp", w: 320, h: 206 },
  { amount: 800, value: 1000, src: "/christmas-gift-card-800.webp", w: 882, h: 571 },
];

const BUY_URL = "https://shelbiaesthetics.myaestheticrecord.com/online-booking";

export default function GiftCards() {
  return (
    <main className="pt-48 pb-24 bg-white min-h-screen font-sans text-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-charcoal mb-2"
          >
            Choose Your Giftcard
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-charcoal/60 text-lg"
          >
            Select the perfect amount for your gift
          </motion.p>
        </div>

        {/* Christmas Gift Card Special */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-16 rounded-3xl bg-[#14281f] text-white p-8 md:p-12"
          aria-labelledby="christmas-special"
        >
          <p className="text-center text-xs tracking-[0.3em] uppercase text-[#d9b867] mb-3">Merry Christmas</p>
          <h2 id="christmas-special" className="text-center font-serif text-3xl md:text-5xl mb-3">Christmas Gift Card Special</h2>
          <div className="h-px w-16 bg-[#d9b867] mx-auto mb-10"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-12">
            {christmasOffers.map((o) => (
              <div key={o.buy} className="rounded-2xl border border-[#d9b867]/60 p-8 text-center">
                <p className="text-xs tracking-[0.25em] uppercase text-white/70 mb-2">Buy a</p>
                <p className="font-serif text-5xl mb-1">${o.buy}</p>
                <p className="text-xs tracking-[0.25em] uppercase text-white/70 mb-4">Gift Card</p>
                <p className="text-[#d9b867] text-xl mb-4">+</p>
                <p className="font-serif text-4xl text-[#d9b867] mb-1">${o.friend}</p>
                <p className="font-serif italic text-white/80 mb-4">gift card for a friend</p>
                <span className="inline-block rounded-full bg-[#d9b867] text-[#14281f] text-xs font-bold tracking-widest uppercase px-4 py-1">On us</span>
              </div>
            ))}
          </div>

          <p className="text-center text-xs tracking-[0.25em] uppercase text-white/70 mb-6">Christmas gift card designs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {christmasCards.map((c) => (
              <figure key={c.amount}>
                <img
                  src={c.src}
                  width={c.w}
                  height={c.h}
                  loading="lazy"
                  alt={`Shelbi Aesthetics & Wellness Christmas gift card: $${c.amount} gift card, a $${c.value.toLocaleString("en-US")} value`}
                  className="w-full h-auto rounded-2xl shadow-lg"
                />
                <figcaption className="text-center text-sm text-white/80 mt-3">
                  ${c.amount} gift card, a ${c.value.toLocaleString("en-US")} value
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="text-center">
            <a
              href={BUY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-[#d9b867] text-[#14281f] font-semibold text-sm tracking-widest uppercase hover:bg-white transition-colors duration-300"
            >
              Buy a Gift Card
            </a>
            <p className="text-white/70 text-sm mt-4">
              Questions? Call <a href="tel:+12817573250" className="text-[#d9b867] hover:underline">(281) 757-3250</a>
            </p>
          </div>
        </motion.section>

        <h2 className="text-2xl font-serif text-charcoal mb-6">All gift card amounts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {giftCards.map((card, index) => (
            <motion.div
              key={card.value}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden flex flex-col"
            >
              {/* Card Image Area */}
              <div className={`h-64 flex items-center justify-center ${card.isSpecial ? 'bg-black' : 'bg-gray-200'}`}>
                <img 
                  src="https://storage.googleapis.com/clients-ai-studio/Shelbi%20Aesthetics/Image%20from%20Michael%20Riga%20Mail.png" 
                  alt="Shelbi Aesthetics Logo" 
                  className={`w-48 h-48 object-contain ${card.isSpecial ? '' : 'brightness-0 opacity-50'}`}
                />
              </div>

              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-charcoal mb-4">Shelbi Aesthetics</h3>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-baseline">
                    <span className="font-bold text-charcoal/70 w-32">Giftcard value:</span>
                    <span className="font-bold text-charcoal">${card.value}</span>
                  </div>
                  <div className="flex items-baseline">
                    <span className="font-bold text-charcoal/70 w-32">Purchase price:</span>
                    <span className="font-bold text-charcoal">${card.price}</span>
                  </div>
                </div>
                
                <p className="text-xs text-charcoal/50 mb-8">Additional charges may apply</p>
                
                <div className="mt-auto">
                  <a 
                    href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-charcoal text-white rounded-full flex items-center justify-center text-sm font-bold hover:bg-charcoal/90 transition-colors"
                  >
                    Buy Now
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
