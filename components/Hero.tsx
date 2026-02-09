import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative pt-12 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-accent/30 via-[#f5f5ef] to-primary/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
            Votre havre de paix
            <span className="block text-primary mt-2">en Bretagne</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-12 leading-relaxed">
            Découvrez nos biens d'exception au cœur du Finistère. Des espaces
            neufs et contemporains, pensés pour votre confort.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#biens"
              className="px-8 py-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl"
            >
              Découvrir nos biens
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary/5 transition-all"
            >
              Nous contacter
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
