import kubrawiyyaMasthead from "../assets/kubra/kubrawiyya-collection-masthead.jpg";

type KubrawiyyaMastheadProps = {
  pageTitle?: boolean;
};

export function KubrawiyyaMasthead({ pageTitle = false }: KubrawiyyaMastheadProps) {
  return (
    <section aria-label="Kubrawiyya collection" className="border-b border-gold/35 bg-[#061e28]">
      {pageTitle && <h1 className="sr-only">Kubrawiyya</h1>}
      <img
        src={kubrawiyyaMasthead}
        alt="Kubrawiyya collection masthead: a lamp of inner light beside a saying of Najm al-Din Kubra"
        className="mx-auto block h-auto w-full max-w-[1600px]"
        loading="eager"
        fetchPriority="high"
      />
    </section>
  );
}
