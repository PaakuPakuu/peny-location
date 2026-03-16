"use client";

import { useState } from "react";
import { getAllProperties } from "@/lib/data/properties";

const availableProperties = getAllProperties().filter(
  (property) => property.available,
);

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    property: "",
    message: "",
  });

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    // No action configured as requested
    console.log("Form data:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const selectedProperty = availableProperties.find(
    (property) => property.slug === formData.property,
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Nom complet *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
          placeholder="Jean Dupont"
        />
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          value={formData.email}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
          placeholder="jean.dupont@exemple.fr"
        />
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Téléphone
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
          placeholder="06 12 34 56 78"
        />
      </div>

      {/* Property Selection */}
      <div>
        <label
          htmlFor="property"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Bien concerné
        </label>
        <select
          id="property"
          name="property"
          value={formData.property}
          onChange={handleChange}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none bg-white"
        >
          <option value="">Sélectionnez un bien</option>
          {availableProperties.map((property) => (
            <option key={property.id} value={property.slug}>
              {property.title}
            </option>
          ))}
        </select>
        {selectedProperty?.requirements?.length ? (
          <div className="mt-4 p-4 rounded-lg bg-accent/30 border border-primary/20">
            <p className="text-sm font-semibold text-foreground mb-2">
              Conditions pour ce bien
            </p>
            <ul className="space-y-1 text-sm text-gray-700">
              {selectedProperty.requirements.map((requirement) => (
                <li key={requirement}>• {requirement}</li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none resize-none"
          placeholder="Parlez-nous de votre projet..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full px-8 py-4 bg-primary text-white font-medium rounded-lg hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl"
      >
        Envoyer le message
      </button>

      <p className="text-sm text-gray-500 text-center">* Champs obligatoires</p>
    </form>
  );
}
