// RitualBtn.jsx
import { Droplet, Shield, Leaf, Sparkles, Star } from "lucide-react";

const RitualButtons = ({ rituals, onSelect }) => {
  const defaultRituals = rituals || [
    { name: "Cleanser", icon: <Droplet /> },
    { name: "Treat", icon: <Leaf /> },
    { name: "Restore", icon: <Sparkles /> },
    { name: "Protect", icon: <Shield /> },
    { name: "Indulge", icon: <Star /> },
  ];

  return (
    <div className="w-full">
      {/* Full-bleed scroller on mobile with edge fades */}
      <div className="relative -mx-4 px-4 sm:mx-0 sm:px-0">
        {/* left/right fades (mobile only) */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-8 bg-gradient-to-r from-sky-200 to-transparent sm:hidden" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-8 bg-gradient-to-l from-sky-200 to-transparent sm:hidden" />

        <div className="flex gap-3 sm:gap-6 overflow-x-auto sm:overflow-visible no-scrollbar snap-x snap-mandatory sm:snap-none justify-start sm:justify-center">
          {defaultRituals.map((item, index) => (
            <div
              key={index}
              className="snap-start shrink-0 sm:shrink initial scale-90 sm:scale-100"
              onClick={() => onSelect?.(item)}
            >
              {/* BUTTON (unchanged as requested) */}
              <button
                className="
                  flex items-center gap-3 
                  px-10 py-5 
                  text-lg font-semibold 
                  bg-black text-white 
                  border border-gray-700 
                  rounded-full shadow-md 
                  hover:bg-white hover:text-black hover:border-black 
                  transition-all duration-300 ease-in-out 
                  transform hover:scale-105
                "
              >
                <div className="text-2xl">{item.icon}</div>
                {item.name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RitualButtons;