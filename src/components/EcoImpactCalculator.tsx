import React, { useState } from 'react';
import { Leaf, Droplet, Trees, Wind, RefreshCw } from 'lucide-react';

export const EcoImpactCalculator: React.FC = () => {
  const [tripsPerYear, setTripsPerYear] = useState<number>(6);
  const [usesBioGear, setUsesBioGear] = useState<boolean>(true);
  const [swappedSingleUse, setSwappedSingleUse] = useState<boolean>(true);
  const [gearRepairHabit, setGearRepairHabit] = useState<boolean>(true);

  const bottlesSavedAnnual = tripsPerYear * (swappedSingleUse ? 36 : 8) + (usesBioGear ? 24 : 0);
  const co2PreventedKg = Math.round(tripsPerYear * (usesBioGear ? 18.5 : 4) + (gearRepairHabit ? 45 : 10));
  const waterConservedLiters = tripsPerYear * (usesBioGear ? 280 : 50) + (gearRepairHabit ? 600 : 0);
  const nativeTreesFunded = Math.round(co2PreventedKg / 25);

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#023047]/10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-[#023047]/10">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#219ebc] mb-1">
            <Leaf className="w-3.5 h-3.5" />
            <span>Interactive Footprint Tool</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#023047] font-['Outfit']">
            Estimate Your Annual Impact
          </h3>
          <p className="text-xs sm:text-sm text-[#023047]/70 mt-1 max-w-xl">
            Adjust your annual trips and gear habits to see how low-impact swaps compound into measurable conservation savings.
          </p>
        </div>

        <button
          onClick={() => {
            setTripsPerYear(6);
            setUsesBioGear(true);
            setSwappedSingleUse(true);
            setGearRepairHabit(true);
          }}
          className="self-start md:self-center px-3 py-2 rounded-xl text-xs font-semibold text-[#023047]/70 hover:text-[#023047] hover:bg-[#FAF8F5] flex items-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Controls Column */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-[#023047]">
                Outdoor Trips Per Year
              </label>
              <span className="px-3 py-1 rounded-lg bg-[#023047] text-white text-xs font-bold">
                {tripsPerYear} trips
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="24"
              value={tripsPerYear}
              onChange={(e) => setTripsPerYear(Number(e.target.value))}
              className="w-full accent-[#219ebc] cursor-pointer h-2 bg-[#023047]/10 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-[#023047]/50 mt-1">
              <span>Weekend (1)</span>
              <span>Frequent Explorer (24)</span>
            </div>
          </div>

          {[
            {
              title: 'Upcycled Gear & Bio-Acetate Eyewear',
              desc: 'Plant cellulose and recovered marine polymers instead of virgin plastics.',
              active: usesBioGear,
              toggle: () => setUsesBioGear(!usesBioGear)
            },
            {
              title: 'Zero Single-Use Trail Kit',
              desc: 'Reusable bottles, camp cutlery, and refillable sun protection.',
              active: swappedSingleUse,
              toggle: () => setSwappedSingleUse(!swappedSingleUse)
            },
            {
              title: 'Repair Before Replace',
              desc: 'Using Solterra Loop repairs to extend product lifespan.',
              active: gearRepairHabit,
              toggle: () => setGearRepairHabit(!gearRepairHabit)
            }
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between gap-4 p-4 bg-[#FAF8F5] rounded-2xl border border-[#023047]/10"
            >
              <div>
                <div className="text-xs font-bold text-[#023047]">{item.title}</div>
                <div className="text-[11px] text-[#023047]/65 mt-0.5">{item.desc}</div>
              </div>
              <button
                onClick={item.toggle}
                aria-label={item.title}
                className={`w-11 h-6 rounded-full transition-colors p-0.5 flex items-center shrink-0 ${
                  item.active ? 'bg-[#023047] justify-end' : 'bg-[#023047]/20 justify-start'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-white shadow-sm" />
              </button>
            </div>
          ))}
        </div>

        {/* Output Metrics Column */}
        <div className="lg:col-span-6 bg-[#023047] text-white p-6 sm:p-8 rounded-3xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#8ecae6]">
              Estimated Annual Impact
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 text-[#8ecae6] mb-1">
                <Droplet className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-wider font-semibold">Plastic Diverted</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                {bottlesSavedAnnual}
              </div>
              <div className="text-[11px] text-white/60 mt-0.5">bottles eliminated</div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 text-[#8ecae6] mb-1">
                <Wind className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-wider font-semibold">CO₂ Prevented</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                {co2PreventedKg} kg
              </div>
              <div className="text-[11px] text-white/60 mt-0.5">emissions avoided</div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 text-[#8ecae6] mb-1">
                <Trees className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-wider font-semibold">Trees Equivalent</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                +{nativeTreesFunded}
              </div>
              <div className="text-[11px] text-white/60 mt-0.5">native trees funded</div>
            </div>

            <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 text-[#8ecae6] mb-1">
                <Droplet className="w-4 h-4" />
                <span className="text-[11px] uppercase tracking-wider font-semibold">Water Saved</span>
              </div>
              <div className="text-2xl sm:text-3xl font-black font-['Outfit'] text-white">
                {waterConservedLiters.toLocaleString()} L
              </div>
              <div className="text-[11px] text-white/60 mt-0.5">watershed preserved</div>
            </div>
          </div>

          <p className="text-xs text-white/70 leading-relaxed">
            Every purchase supports Australian native reforestation and coastal marine waste recovery through our 1% For The Wild commitment.
          </p>
        </div>
      </div>
    </div>
  );
};
