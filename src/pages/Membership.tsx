import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, CreditCard, X, ChevronRight } from "lucide-react";

const foreverFresh = {
  initialFee: 199,
  common: [
    { label: "4 Tox a Year", text: "Every 90 days, 64 units upper face", note: "Choose Daxxify or Jeuveau" },
    { label: "Extra Areas", text: "10% off each area after", note: "Cannot be banked" },
    { label: "Skin Care", text: "10% off" },
    { label: "Quarterly", text: "Nano Laser Peel or ClearSilk", note: "Use it or lose it" },
  ],
  tiers: [
    {
      tier: "Gold",
      price: 199,
      extra: [
        { label: "Laser Hair Removal", text: "6-treatment series, 1 area", note: "Lips, sideburns or chin" },
        { label: "Annually", text: "1 SkinPen with 1 Elastic Lab booster" },
      ],
    },
    {
      tier: "Elite",
      price: 250,
      extra: [
        {
          label: "Laser Hair Removal",
          text: "12-treatment series, choose one:",
          note: "2 small areas, 6 each (lips, sideburns, chin) | 1 large area (underarms or bikini)",
        },
        { label: "Annually", text: "1 BBL or Moxi", note: "Redeemable after 6 months of membership" },
        { label: "SkinPen", text: "2 treatments with Crystal Rose" },
      ],
    },
  ],
};

const flat = (t: (typeof foreverFresh.tiers)[number]) =>
  [...foreverFresh.common, ...t.extra].map(
    (p) => `${p.label}: ${p.text}${p.note ? ` (${p.note})` : ""}`,
  );

const memberships = [
  {
    name: "Give Me Everything",
    price: "159.00",
    details: [
      "Contact us for full details on this membership tier."
    ]
  },
  {
    name: "Good Skin Club- Pink Tier",
    price: "150.00",
    details: [
      "Contact us for full details on this membership tier."
    ]
  },
  {
    name: "Forever Fresh Club: Gold",
    price: "199.00",
    fee: foreverFresh.initialFee,
    details: flat(foreverFresh.tiers[0]),
  },
  {
    name: "Forever Fresh Club: Elite",
    price: "250.00",
    fee: foreverFresh.initialFee,
    details: flat(foreverFresh.tiers[1]),
  },
  {
    name: "The Wellness Base",
    price: "149.00",
    details: [
      "Contact us for full details on this membership tier."
    ]
  },
  {
    name: "Beauty+Biohacking",
    price: "325.00",
    details: [
      "Contact us for full details on this membership tier."
    ]
  }
];

export default function Membership() {
  const [selectedMembership, setSelectedMembership] = useState<typeof memberships[0] | null>(null);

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
            Choose Your Membership
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-charcoal/60 text-lg"
          >
            Select a membership plan that works for you
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {memberships.map((membership, index) => (
            <motion.div
              key={membership.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 hover:shadow-md transition-shadow flex flex-col"
            >
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-charcoal mb-6">
                <CreditCard className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold text-charcoal mb-2">{membership.name}</h3>
              
              <div className="flex items-baseline mb-1">
                <span className="text-3xl font-bold text-charcoal">${membership.price}</span>
                <span className="text-charcoal/60 ml-1">/Month</span>
              </div>
              
              <p className="text-xs text-charcoal/50 mb-6">
                {"fee" in membership ? `+ $${membership.fee} initial fee` : "Additional charges may apply"}
              </p>
              
              <button 
                onClick={() => setSelectedMembership(membership)}
                className="text-sm font-bold text-charcoal mb-8 text-left hover:underline"
              >
                Read More
              </button>
              
              <div className="mt-auto">
                <a 
                  href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-charcoal text-white rounded-full flex items-center justify-center text-sm font-bold hover:bg-charcoal/90 transition-colors"
                >
                  Join Now <ChevronRight className="w-4 h-4 ml-1" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Forever Fresh Club */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-20 max-w-5xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif text-charcoal mb-3">Forever Fresh Club</h2>
            <div className="h-px w-16 bg-gold mx-auto mb-4"></div>
            <p className="text-charcoal/70 text-sm md:text-base max-w-2xl mx-auto">
              Membership tiers with Tox, skin care savings and laser perks. Both tiers have a ${foreverFresh.initialFee} initial fee.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {foreverFresh.tiers.map((t, i) => (
              <motion.div
                key={t.tier}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl border border-gold/40 bg-sand/30 p-8 hover:shadow-xl transition-shadow duration-300"
              >
                <p className="text-xs tracking-[0.25em] uppercase text-gold mb-2">+ ${foreverFresh.initialFee} initial fee</p>
                <h3 className="text-2xl font-serif text-charcoal mb-1">{t.tier}</h3>
                <p className="mb-5">
                  <span className="text-3xl font-bold text-charcoal">${t.price}</span>
                  <span className="text-charcoal/60 ml-1">/Month</span>
                </p>
                <p className="text-xs font-bold tracking-widest uppercase text-charcoal/70 mb-3">Membership Perks</p>
                <ul className="space-y-3">
                  {[...foreverFresh.common, ...t.extra].map((perk) => (
                    <li key={perk.label} className="flex items-start gap-3 text-sm text-charcoal/80">
                      <Check className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span>
                        <span className="font-bold">{perk.label}:</span> {perk.text}
                        {perk.note && <span className="block text-xs text-charcoal/60">{perk.note}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 bg-sand/30 p-8 rounded-2xl border border-gold/20 text-center max-w-4xl mx-auto space-y-4 text-sm text-charcoal/80"
        >
          <p className="font-serif text-lg text-charcoal mb-2">
            Your Monthly Credit May be Used Immediately OR Banked & Applied
            Towards Future Visits.
          </p>
          <p className="leading-relaxed">
            Our Beauty Bank is uniquely structured to provide flexibility as you
            bank monthly credits for bigger procedures, or use them as often as
            you choose for more frequent treatments or products. How you use
            your membership is entirely up to you!
          </p>
          <p className="font-medium text-charcoal mt-6 uppercase tracking-widest text-xs">
            * Memberships are non-refundable
          </p>
        </motion.div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedMembership && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative max-h-[80vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedMembership(null)}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-charcoal" />
              </button>

              <h3 className="text-2xl font-serif text-charcoal mb-2">{selectedMembership.name}</h3>
              <div className="flex items-baseline mb-6">
                <span className="text-3xl font-bold text-gold">${selectedMembership.price}</span>
                <span className="text-charcoal/60 ml-1">/Month</span>
              </div>
              {"fee" in selectedMembership && (
                <p className="text-xs tracking-widest uppercase text-charcoal/60 -mt-4 mb-6">+ ${selectedMembership.fee} initial fee</p>
              )}

              <div className="space-y-4">
                <h4 className="font-bold text-sm uppercase tracking-wider text-charcoal/70">What's Included</h4>
                <ul className="space-y-3">
                  {selectedMembership.details.map((detail, i) => (
                    <li key={i} className="flex items-start text-sm text-charcoal/80">
                      <Check className="w-5 h-5 text-gold mr-3 flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-100">
                <a 
                  href="https://shelbiaesthetics.myaestheticrecord.com/online-booking" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-gold text-white rounded-full flex items-center justify-center text-sm font-bold hover:bg-charcoal transition-colors"
                >
                  Join This Membership
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
