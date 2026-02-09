import Hero from "@/components/Hero";
import PropertyCard from "@/components/PropertyCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAllProperties } from "@/lib/data/properties";
import Link from "next/link";

export default function Home() {
  const properties = getAllProperties();

  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Properties Section */}
        <section
          id="biens"
          className="py-20 px-4 sm:px-6 lg:px-8"
          style={{ backgroundColor: "#f5f5ef" }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Nos biens disponibles
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Découvrez notre sélection de biens neufs en Bretagne, pensés
                pour votre confort et votre bien-être.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary to-primary-dark text-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold mb-6">
              Prêt à découvrir votre futur logement ?
            </h2>
            <p className="text-xl mb-8 text-white/90">
              Contactez-nous dès maintenant pour plus d'informations ou pour
              planifier une visite.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-primary font-medium rounded-lg hover:bg-accent transition-all shadow-lg"
            >
              Nous contacter
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
