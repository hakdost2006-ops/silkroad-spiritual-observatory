import khwajaganMasthead from "../assets/khwajagan/khwajagan-collection-masthead.jpg";

type KhwajaganMastheadProps = {
  pageTitle?: boolean;
};

export function KhwajaganMasthead({ pageTitle = false }: KhwajaganMastheadProps) {
  return (
    <section aria-label="Khwajagan collection" className="border-b border-gold/35 bg-[#0b2b24]">
      {pageTitle && <h1 className="sr-only">Khwajagan</h1>}
      <img
        src={khwajaganMasthead}
        alt="Khwajagan collection masthead: a Bukhara arch beside the saying solitude in the gathering"
        className="mx-auto block h-auto w-full max-w-[1600px]"
        loading="eager"
        fetchPriority="high"
      />
    </section>
  );
}
