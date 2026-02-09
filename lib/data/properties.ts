import { Property } from "@/lib/types";

export const properties: Property[] = [
  {
    id: "1",
    slug: "maison-bois-finistere",
    title: "Maison Bois Neuve",
    type: "maison",
    surface: 50,
    bedrooms: 2,
    description:
      "Magnifique maison bois neuve de 50m², alliant confort moderne et charme naturel. Située dans le Finistère, cette propriété offre un cadre de vie paisible à proximité de la mer.",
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
  },
  {
    id: "2",
    slug: "appartement-finistere",
    title: "Appartement Neuf avec Balcon",
    type: "appartement",
    surface: 42,
    bedrooms: 1,
    description:
      "Superbe appartement neuf au 1er étage de 42m². Lumineux et moderne, il dispose d'une grande chambre et d'un balcon agréable. Accès privilégié à un bois aménagé de 3 hectares.",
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
        { name: "Bois aménagé", distance: "Accès direct" },
      ],
    },
    images: [
      "/images/app2.png",
      "/images/app4.png",
      "/images/app1.png",
      "/images/app3.png",
    ],
    available: true,
  },
];

export const getPropertyBySlug = (slug: string): Property | undefined => {
  return properties.find((property) => property.slug === slug);
};

export const getAllProperties = (): Property[] => {
  return properties;
};
