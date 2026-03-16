import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getPropertyBySlug, getAllProperties } from "@/lib/data/properties";

export async function generateStaticParams() {
  const properties = getAllProperties();
  return properties.map((property) => ({
    slug: property.slug,
  }));
}

interface PropertyPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PropertyPage({ params }: PropertyPageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen" style={{ backgroundColor: "#f5f5ef" }}>
        {/* Hero Section with Image */}
        <section className="relative h-[60vh] bg-gradient-to-br from-accent/20 to-primary/10">
          {property.images && property.images[0] ? (
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover"
              priority
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <svg
                  className="w-32 h-32 mx-auto text-primary/30 mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                <p className="text-xl text-gray-400">Photos à venir</p>
              </div>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-4 py-1.5 bg-primary text-white text-sm font-medium rounded-full">
                  NEUF
                </span>
                {property.available && (
                  <span className="px-4 py-1.5 bg-emerald-600 text-white text-sm font-medium rounded-full">
                    Disponible
                  </span>
                )}
              </div>
              <h1 className="text-5xl font-bold text-white mb-2">
                {property.title}
              </h1>
              <p className="text-xl text-white/90 flex items-center gap-2">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                {property.location.city}, {property.location.region}
              </p>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2">
                {/* Key Stats */}
                <div className="grid grid-cols-2 gap-6 mb-12">
                  <div className="text-center p-6 bg-accent/20 rounded-xl">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {property.surface}m²
                    </div>
                    <div className="text-sm text-gray-600">Surface</div>
                  </div>
                  <div className="text-center p-6 bg-accent/20 rounded-xl">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {property.bedrooms}
                    </div>
                    <div className="text-sm text-gray-600">
                      {property.bedrooms > 1 ? "Chambres" : "Chambre"}
                    </div>
                  </div>
                  <div className="text-center p-6 bg-accent/20 rounded-xl capitalize">
                    <div className="text-2xl font-bold text-primary mb-2">
                      {property.type}
                    </div>
                    <div className="text-sm text-gray-600">Type</div>
                  </div>
                  <div className="text-center p-6 bg-accent/20 rounded-xl">
                    <div className="text-3xl font-bold text-primary mb-2">
                      {property.monthlyRent}€
                    </div>
                    <div className="text-sm text-gray-600">Loyer</div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    À propos de ce bien
                  </h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {property.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Caractéristiques
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {property.features.map((feature, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-4 rounded-lg"
                        style={{ backgroundColor: "#f5f5ef" }}
                      >
                        <svg
                          className="w-5 h-5 text-primary flex-shrink-0"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Localisation */}
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Localisation
                  </h2>
                  <div className="bg-gradient-to-br from-accent/20 to-primary/10 p-6 rounded-xl">
                    <p className="text-lg text-gray-700 mb-4">
                      Situé dans le {property.location.department} en{" "}
                      {property.location.region}, ce bien bénéficie d'un
                      emplacement privilégié proche de toutes commodités.
                    </p>
                    <div className="space-y-3">
                      {property.location.nearbyPlaces.map((place, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-white rounded-lg"
                        >
                          <span className="font-medium text-gray-800">
                            {place.name}
                          </span>
                          <span className="text-primary font-semibold">
                            {place.distance}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Image Gallery Placeholder */}
                <div className="mb-12">
                  <h2 className="text-3xl font-bold text-foreground mb-6">
                    Galerie photos
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    {property.images.slice(0, 4).map((image, index) => (
                      <div
                        key={index}
                        className="relative h-64 bg-gradient-to-br from-accent/20 to-primary/10 rounded-xl overflow-hidden"
                      >
                        <Image
                          src={image}
                          alt={`${property.title} - Photo ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <p className="text-sm text-gray-400">
                            Photo {index + 1}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="sticky top-24">
                  {/* CTA Card */}
                  <div className="bg-white border-2 border-primary rounded-2xl p-8 shadow-lg mb-6">
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Intéressé par ce bien ?
                    </h3>
                    <p className="text-gray-600 mb-6">
                      Contactez-nous pour plus d'informations ou pour planifier
                      une visite.
                    </p>
                    <div className="space-y-3">
                      <button className="w-full px-6 py-3 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors">
                        Réserver
                      </button>
                      <Link
                        href="/contact"
                        className="block w-full px-6 py-3 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary/5 transition-colors text-center"
                      >
                        Nous contacter
                      </Link>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div
                    className="rounded-2xl p-6"
                    style={{ backgroundColor: "#f5f5ef" }}
                  >
                    <h4 className="font-semibold text-foreground mb-4">
                      Coordonnées
                    </h4>
                    <div className="space-y-3 text-sm">
                      <a
                        href="tel:+33600000000"
                        className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                          />
                        </svg>
                        +33 6 00 00 00 00
                      </a>
                      <a
                        href="mailto:contact@bretagne-locations.fr"
                        className="flex items-center gap-2 text-gray-700 hover:text-primary transition-colors"
                      >
                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                          />
                        </svg>
                        contact@bretagne-locations.fr
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Back to listings */}
        <section
          className="py-12 px-4 sm:px-6 lg:px-8"
          style={{ backgroundColor: "#f5f5ef" }}
        >
          <div className="max-w-7xl mx-auto text-center">
            <Link
              href="/#biens"
              className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Retour à tous les biens
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
