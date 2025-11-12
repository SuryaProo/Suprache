import { FlaskConical, Eye, BadgeDollarSign, Globe2 } from "lucide-react";

const SmartSkincare = ({
  accent = "text-yellow-500", // change to your brand color if needed
}) => {
  const items = [
    {
      title: "Science that Cares",
      desc:
        "We use proven actives, balanced perfectly with gentle botanicals — because results should never come at the cost of comfort.",
      Icon: FlaskConical,
    },
    {
      title: "Full Transparency",
      desc:
        "We share every ingredient, every percentage, and every reason it’s there — so you know exactly what touches your skin.",
      Icon: Eye,
    },
    {
      title: "Affordable Luxury",
      desc:
        "Premium textures, elegant design, and dermatologist-backed results — all at accessible prices.",
      Icon: BadgeDollarSign,
    },
    {
      title: "Global Quality, Made for You",
      desc:
        "Responsible sourcing from around the world, formulated to suit Indian climate, tone, and lifestyle.",
      Icon: Globe2,
    },
  ];

  return (
    <section className="w-full bg-sky-200 py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-neutral-900">
          The Future of Smart Skincare
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm sm:text-base md:text-lg text-neutral-600">
          Welcome to Suprache, where modern science meets effortless glow.
          Every formula is crafted with precision and care — designed for Indian skin and tested for visible results.
        </p>

        {/* Values grid */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 text-left">
          {items.map(({ title, desc, Icon }, i) => (
            <div key={i} className="flex flex-col items-center md:items-start">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-neutral-200 bg-white shadow-sm">
                <Icon className={`h-6 w-6 ${accent}`} />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-neutral-900">{title}</h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SmartSkincare;