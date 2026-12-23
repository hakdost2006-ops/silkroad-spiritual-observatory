import naqshbandiyyaMasthead from "../assets/naqshbandi/naqshbandiyya-header-2070.jpg";

export function NaqshbandiyyaMasthead() {
  return (
    <section aria-label="Naqshbandiyya collection" className="border-b border-gold/35 bg-[#0e3633]">
      <img
        src={naqshbandiyyaMasthead}
        width={2576}
        height={1030}
        alt="Naqshbandiyya collection masthead: the saying “Hands at work, heart with the Friend” beside an arched panel with a four-by-four number square of 2,070"
        className="mx-auto block h-auto w-full max-w-[1600px]"
        loading="eager"
        fetchPriority="high"
      />
    </section>
  );
}
