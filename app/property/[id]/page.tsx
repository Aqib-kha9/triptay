'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, Star, MapPin, Users, Wifi, Wind, UtensilsCrossed, Users2, Clock, Check } from 'lucide-react';
import Link from 'next/link';

interface PropertyDetails {
  id: string;
  name: string;
  location: string;
  price: number;
  rating: number;
  reviews: number;
  images: string[];
  type: string;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  host: string;
  hostImage: string;
  verified: boolean;
  description: string;
  amenities: Array<{ icon: any; name: string }>;
}

const property: PropertyDetails = {
  id: '1',
  name: 'Mist Valley Tea Plantation',
  location: 'Munnar, Kerala',
  price: 2200,
  rating: 4.92,
  reviews: 127,
  images: [
    '/properties/mist-valley-hero.jpg',
    '/properties/coffee-farm-hero.jpg',
    '/properties/himalayan-cottage-hero.jpg',
    '/properties/terracotta-home-hero.jpg',
  ],
  type: 'Tea Estate',
  guests: 4,
  bedrooms: 2,
  bathrooms: 2,
  host: 'Rajesh Kumar',
  hostImage: 'https://api.dicebear.com/7.x/avataaars/jpg?seed=rajesh',
  verified: true,
  description: 'Experience the magic of Kerala\'s tea plantations. Wake up to mist-covered hills, learn to harvest tea leaves with our family, and enjoy authentic Kerala cuisine prepared with organic ingredients from our farm. This cozy homestay is your gateway to real village life.',
  amenities: [
    { icon: Wifi, name: 'WiFi' },
    { icon: Wind, name: 'Air conditioning' },
    { icon: UtensilsCrossed, name: 'Full kitchen' },
    { icon: Users2, name: 'TV' },
    { icon: Users2, name: 'Parking' },
    { icon: Users2, name: 'Garden' },
  ]
};

const reviews = [
  {
    id: 1,
    author: 'Arjun Malhotra',
    rating: 5,
    date: 'March 2024',
    text: 'One of the most transformative experiences of my life. Rajesh and his family made us feel like part of their home. The tea plantation tour was incredible, and the food was outstanding.',
    image: 'https://api.dicebear.com/7.x/avataaars/jpg?seed=arjun'
  },
  {
    id: 2,
    author: 'Priya Sharma',
    rating: 5,
    date: 'February 2024',
    text: 'Absolutely loved every moment! The homestay is clean, comfortable, and has all necessary amenities. Highly recommended for anyone looking to escape city life.',
    image: 'https://api.dicebear.com/7.x/avataaars/jpg?seed=priya'
  },
  {
    id: 3,
    author: 'Rohan Singh',
    rating: 4,
    date: 'January 2024',
    text: 'Great property with amazing views. The only thing I would improve is better WiFi connection, but overall a fantastic stay.',
    image: 'https://api.dicebear.com/7.x/avataaars/jpg?seed=rohan'
  }
];

export default function PropertyDetail({ params }: { params: { id: string } }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [nights, setNights] = useState(0);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const calculateTotal = () => {
    return property.price * nights;
  };

  return (
    <main className="w-full bg-background">
      {/* Navigation */}
      <nav className="border-b border-border sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <Link href="/">
            <div className="text-2xl font-bold tracking-tight text-primary">TripTay</div>
          </Link>
          <button className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-accent transition">Sign In</button>
        </div>
      </nav>

      {/* Image Gallery */}
      <section className="relative bg-black">
        <div className="relative h-screen max-h-96 overflow-hidden">
          <img
            src={property.images[currentImageIndex]}
            alt={property.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 z-10 transition"
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-3 z-10 transition"
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-4 right-4 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition z-10"
          >
            <Heart className={`w-6 h-6 ${isFavorite ? 'fill-destructive text-destructive' : 'text-foreground'}`} />
          </button>
          <div className="absolute bottom-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
            {currentImageIndex + 1} / {property.images.length}
          </div>
        </div>
      </section>

      {/* Property Content */}
      <section className="py-12 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Header */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-sm text-primary font-semibold uppercase mb-2">{property.type}</p>
                    <h1 className="text-4xl font-bold text-foreground mb-2">{property.name}</h1>
                    <p className="text-lg text-foreground/60 flex items-center gap-2">
                      <MapPin className="w-5 h-5" />
                      {property.location}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 justify-end mb-2">
                      <Star className="w-5 h-5 fill-primary text-primary" />
                      <span className="text-2xl font-bold text-foreground">{property.rating}</span>
                    </div>
                    <p className="text-foreground/60">({property.reviews} reviews)</p>
                  </div>
                </div>
              </div>

              {/* Property Info */}
              <div className="grid grid-cols-3 gap-4 border-y border-border py-6">
                <div>
                  <p className="text-sm text-foreground/60 mb-1">Guests</p>
                  <p className="text-2xl font-bold text-foreground flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    {property.guests}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 mb-1">Bedrooms</p>
                  <p className="text-2xl font-bold text-foreground">{property.bedrooms}</p>
                </div>
                <div>
                  <p className="text-sm text-foreground/60 mb-1">Bathrooms</p>
                  <p className="text-2xl font-bold text-foreground">{property.bathrooms}</p>
                </div>
              </div>

              {/* Description */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-4">About this property</h2>
                <p className="text-foreground/70 leading-relaxed mb-6">{property.description}</p>
              </div>

              {/* Amenities */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">What this place offers</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity) => (
                    <div key={amenity.name} className="flex items-center gap-3">
                      <amenity.icon className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground/70">{amenity.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Host Info */}
              <div className="border border-border rounded-xl p-8">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={property.hostImage}
                    alt={property.host}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                      {property.host}
                      {property.verified && (
                        <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      )}
                    </h3>
                    <p className="text-sm text-foreground/60">Verified Host · Hosted 156 guests</p>
                  </div>
                </div>
                <p className="text-foreground/70 mb-4">
                  Rajesh Kumar has been hosting travelers for 5+ years and has a 4.92 rating. He&apos;s committed to providing authentic experiences and making sure every guest feels at home.
                </p>
                <button className="w-full border border-foreground text-foreground py-3 rounded-lg font-semibold hover:bg-secondary transition">
                  Contact Host
                </button>
              </div>

              {/* Reviews */}
              <div>
                <h2 className="text-2xl font-bold text-foreground mb-6">Guest reviews</h2>
                <div className="space-y-6">
                  {reviews.map((review) => (
                    <div key={review.id} className="border-b border-border pb-6 last:border-b-0">
                      <div className="flex items-start gap-4 mb-3">
                        <img
                          src={review.image}
                          alt={review.author}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-foreground">{review.author}</h3>
                          <p className="text-sm text-foreground/60">{review.date}</p>
                        </div>
                        <div className="ml-auto text-right">
                          <div className="flex gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-foreground/70">{review.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-white border border-border rounded-2xl p-8 shadow-lg">
                {/* Price */}
                <div className="mb-6">
                  <p className="text-sm text-foreground/60 mb-1">Price per night</p>
                  <p className="text-4xl font-bold text-foreground">
                    ₹{property.price.toLocaleString()}
                  </p>
                </div>

                {/* Booking Form */}
                <form className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Check In</label>
                    <input
                      type="date"
                      value={checkIn}
                      onChange={(e) => {
                        setCheckIn(e.target.value);
                        if (checkOut) {
                          const inDate = new Date(e.target.value);
                          const outDate = new Date(checkOut);
                          const diff = Math.ceil((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));
                          setNights(diff > 0 ? diff : 0);
                        }
                      }}
                      className="w-full border border-border rounded-lg px-4 py-2 text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Check Out</label>
                    <input
                      type="date"
                      value={checkOut}
                      onChange={(e) => {
                        setCheckOut(e.target.value);
                        if (checkIn) {
                          const inDate = new Date(checkIn);
                          const outDate = new Date(e.target.value);
                          const diff = Math.ceil((outDate.getTime() - inDate.getTime()) / (1000 * 60 * 60 * 24));
                          setNights(diff > 0 ? diff : 0);
                        }
                      }}
                      className="w-full border border-border rounded-lg px-4 py-2 text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-foreground mb-2">Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(parseInt(e.target.value))}
                      className="w-full border border-border rounded-lg px-4 py-2 text-foreground"
                    >
                      {[1, 2, 3, 4, 5, 6].map(g => (
                        <option key={g} value={g}>{g} guest{g > 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </form>

                {/* Price Breakdown */}
                {nights > 0 && (
                  <div className="border-t border-border pt-4 mb-6 space-y-2">
                    <div className="flex justify-between text-foreground/70">
                      <span>₹{property.price.toLocaleString()} × {nights} nights</span>
                      <span>₹{(property.price * nights).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-foreground/70">
                      <span>Service fee</span>
                      <span>₹{Math.ceil(calculateTotal() * 0.05).toLocaleString()}</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span>₹{(calculateTotal() + Math.ceil(calculateTotal() * 0.05)).toLocaleString()}</span>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <button className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-accent transition mb-3">
                  Reserve
                </button>
                <p className="text-xs text-center text-foreground/60">You won&apos;t be charged yet</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white/70 py-12 border-t border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">TripTay</h3>
              <p className="text-sm">Your gateway to authentic rural India</p>
            </div>
            {[
              { title: 'Browse', links: ['Homestays', 'Experiences', 'Groups'] },
              { title: 'Hosting', links: ['Become a Host', 'Host Guide', 'Resources'] },
              { title: 'Support', links: ['Help Centre', 'Safety', 'Community'] }
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-4">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm hover:text-white transition">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-8 flex items-center justify-between">
            <p className="text-sm">© 2025 TripTay. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
