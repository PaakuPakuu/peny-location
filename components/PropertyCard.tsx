import Link from "next/link";
import Image from "next/image";
import { Property } from "@/lib/types";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">
      {/* Image with placeholder */}
      <div className="relative h-64 bg-gradient-to-br from-accent/20 to-primary/10 overflow-hidden">
        {property.images && property.images[0] ? (
          <Image
            src={property.images[0]}
            alt={property.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <svg
                className="w-16 h-16 mx-auto text-primary/30 mb-2"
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
              <p className="text-sm text-gray-400">Photos à venir</p>
            </div>
          </div>
        )}
        {property.available && (
          <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-600 text-white text-xs font-medium rounded-full">
            Disponible
          </div>
        )}
        <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur-sm text-primary text-xs font-medium rounded-full">
          NEUF
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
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
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span>{property.location.region}</span>
        </div>

        <h3 className="text-2xl font-semibold text-foreground mb-3">
          {property.title}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-4">
          {property.description}
        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-4 mb-6 text-sm text-gray-700">
          <div className="flex items-center gap-1">
            <span className="font-semibold">{property.surface}m²</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="font-semibold">{property.bedrooms}</span>
            <span>chambre{property.bedrooms > 1 ? "s" : ""}</span>
          </div>
          <div className="flex items-center gap-1 capitalize">
            <span className="font-semibold">{property.type}</span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-3">
          <Link
            href={`/biens/${property.slug}`}
            className="flex-1 text-center px-4 py-2.5 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-colors"
          >
            Voir plus
          </Link>
          <button
            className="px-4 py-2.5 border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary/5 transition-colors"
            aria-label="Réserver ce bien"
          >
            Réserver
          </button>
        </div>
      </div>
    </div>
  );
}
