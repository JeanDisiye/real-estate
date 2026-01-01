'use client';

import { useState } from 'react';
// Note: If you haven't installed lucide-react, run: npm install lucide-react
import { Phone, MessageCircle, User, MapPin } from 'lucide-react';

type Image = { id: number; url: string; isFeatured: boolean };

type Property = {
  id: number;
  title: string;
  description: string;
  price: number;
  address: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: Image[];
};

type Props = { property: Property };

export default function PropertyDetailClient({ property }: Props) {
  const [loading, setLoading] = useState(false);
  const [contact, setContact] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const addToCart = () => {
    const key = 'cart_properties';
    const existing: Property[] = JSON.parse(localStorage.getItem(key) || '[]');
    if (!existing.find((p) => p.id === property.id)) {
      existing.push(property);
      localStorage.setItem(key, JSON.stringify(existing));
    }
    alert('Added to cart');
  };

  const submitInquiry = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contact,
          propertyId: property.id,
        }),
      });
      if (!res.ok) throw new Error('Failed to send');
      alert('Inquiry sent!');
      setContact({ name: '', email: '', phone: '', message: '' });
    } catch (e) {
      alert('Error sending inquiry');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-6xl mx-auto p-6">
      {/* Grid Layout: Main Content (2/3) and Sidebar (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: Property Info */}
        <div className="lg:col-span-2">
          <h1 className="text-4xl font-bold mb-2 text-gray-900">{property.title}</h1>
          <p className="flex items-center text-gray-600 mb-4">
            <MapPin size={18} className="mr-1" />
            {property.address}, {property.city}
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            {property.images.map((img) => (
              <img
                key={img.id}
                src={img.url}
                alt={property.title}
                className="w-full h-48 object-cover rounded-lg shadow-sm"
              />
            ))}
          </div>

          <div className="bg-gray-50 p-4 rounded-lg mb-6 flex space-x-6 text-gray-700 font-medium">
            <span>{property.bedrooms} Bedrooms</span>
            <span>{property.bathrooms} Bathrooms</span>
            <span>{property.area} m² Area</span>
          </div>

          <p className="text-2xl font-bold text-blue-600 mb-6">
            ${property.price.toLocaleString()}
          </p>

          <div className="prose max-w-none mb-8">
            <h3 className="text-xl font-semibold mb-2">Description</h3>
            <p className="text-gray-700 leading-relaxed">{property.description}</p>
          </div>

          <button
            onClick={addToCart}
            className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition mb-8"
          >
            ⭐ Save to Favorites
          </button>

          {/* Inquiry Form */}
          <section className="border-t pt-8">
            <h2 className="text-2xl font-bold mb-4">Interested in this property?</h2>
            <div className="space-y-3 max-w-md">
              <input
                className="border w-full p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Full Name"
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
              />
              <input
                className="border w-full p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Email Address"
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
              />
              <input
                className="border w-full p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Phone Number"
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              />
              <textarea
                className="border w-full p-3 rounded-lg h-32 focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="I would like more information about..."
                value={contact.message}
                onChange={(e) => setContact({ ...contact, message: e.target.value })}
              />
              <button
                onClick={submitInquiry}
                disabled={loading}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
              >
                {loading ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Sales Agent Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-lg">
            <h3 className="text-gray-500 uppercase text-xs font-bold tracking-widest mb-4">
              Marketed By
            </h3>
            
            <div className="flex items-center space-x-4 mb-6">
              <div className="bg-blue-100 p-4 rounded-full text-blue-600">
                <User size={32} />
              </div>
              <div>
                <p className="font-bold text-xl text-gray-900">Jean Disiye</p>
                <p className="text-sm text-gray-500">Senior Sales Agent</p>
              </div>
            </div>

            <div className="space-y-3">
              {/* Call Link */}
              <a 
                href="tel:+254795536029" 
                className="flex items-center justify-center space-x-2 w-full py-4 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition font-bold"
              >
                <Phone size={20} />
                <span>Call +254 795536029</span>
              </a>

              {/* WhatsApp Link */}
              <a 
                href="https://wa.me/0795536029" 
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full py-4 bg-green-500 text-white rounded-xl hover:bg-green-600 transition font-bold"
              >
                <MessageCircle size={20} />
                <span>WhatsApp Message</span>
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-100 text-center">
              <p className="text-xs text-gray-400">
                Reference ID: PROPERTY-00{property.id}
              </p>
            </div>
          </div>
        </aside>

      </div>
    </main>
  );
}