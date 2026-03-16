import { Property } from "@/lib/types";

export const properties: Property[] = [
  {
    id: "1",
    slug: "maison-bois-finistere",
    title: "Maison Bois Neuve",
    type: "maison",
    surface: 49,
    bedrooms: 2,
    monthlyRent: 500,
    description:
      "Magnifique maison bois neuve de 49m², alliant confort moderne et charme naturel. Située dans le Finistère, cette propriété offre un cadre de vie paisible à proximité de la mer.",
    features: [
      "Construction neuve",
      "Jardin privé de 500m²",
      "Chauffage électrique",
      "Poêle contemporain",
      "Salle de bain italienne",
      "Cellier",
    ],
    location: {
      city: "Finistère",
      department: "29",
      region: "Bretagne",
      nearbyPlaces: [
        { name: "Plage", distance: "900m" },
        { name: "Port", distance: "500m" },
      ],
    },
    images: [
      "/images/app1.png",
      "/images/app3.png",
      "/images/app2.png",
      "/images/app4.png",
    ],
    available: true,
    requirements: [
      "Garant(s) demandé(s) avec revenu(s) minimum (combinés) : 2300€",
    ],
  },
  {
    id: "2",
    slug: "appartement-finistere",
    title: "Appartement Neuf avec Balcon",
    type: "appartement",
    surface: 42,
    bedrooms: 1,
    monthlyRent: 450,
    description:
      "Superbe appartement neuf au 1er étage de 42m². Lumineux et moderne, il dispose d'une grande chambre et d'un balcon agréable. Square verdoyant au pied de l’immeuble.",
    features: [
      "Construction neuve",
      "1er étage",
      "Grande chambre",
      "Balcon de 5m²",
      "Salle de bain italienne",
      "Pièce à vivre lumineuse",
      "Accès bois aménagé de 3ha",
    ],
    location: {
      city: "Finistère",
      department: "29",
      region: "Bretagne",
      nearbyPlaces: [
        { name: "Commodités", distance: "30-50m" },
        { name: "Chemins boisés", distance: "300m" },
      ],
    },
    images: [
      "/images/app2.png",
      "/images/app4.png",
      "/images/app1.png",
      "/images/app3.png",
    ],
    available: true,
    requirements: ["Revenu minimum conseillé : 1800€"],
  },
];

export const getPropertyBySlug = (slug: string): Property | undefined => {
  return properties.find((property) => property.slug === slug);
};

export const getAllProperties = (): Property[] => {
  return properties;
};
