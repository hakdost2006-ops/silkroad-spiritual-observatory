import yasaviyyaMasthead from "../assets/yasawi/yasaviyya-collection-masthead.jpg";

export function YasaviyyaMasthead() {
  return (
    <section aria-label="Yassaviya collection" className="border-b border-gold/35 bg-[#0f3434]">
      <img
        src={yasaviyyaMasthead}
        alt="Yassaviya collection masthead: a healer's bowl beneath an arch, with Ahmad Yassavi's saying “Wherever you see a broken heart, be its balm” from the Dīwān-i Ḥikmat"
        className="mx-auto block h-auto w-full max-w-[1600px]"
        loading="eager"
        fetchPriority="high"
      />
    </section>
  );
}
