import naqshbandiyyaMasthead from "../assets/naqshbandi/naqshbandiyya-collection-masthead.jpg";

export function NaqshbandiyyaMasthead() {
  return (
    <section aria-label="Naqshbandiyya collection" className="border-b border-gold/35 bg-[#0f2f2a]">
      <img
        src={naqshbandiyyaMasthead}
        alt="Naqshbandiyya collection masthead: the eight Khwajagan sayings and the three Naqshbandi forms of awareness around a circle of silent remembrance"
        className="mx-auto block h-auto w-full max-w-[1600px]"
        loading="eager"
        fetchPriority="high"
      />
    </section>
  );
}
