'use client';

import { Star, Heart, MapPin } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  data: {
    id: number;
    name: string;
    region: string;
    price: number;
    rating: number;
    images: string[];
    category: string;
    distance?: string;
    dates?: string;
  };
  featured?: boolean;
}

export function PropertyCard({ data, featured }: PropertyCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  return (
    <div className={cn(
      "group cursor-pointer flex flex-col gap-4",
      featured ? "md:col-span-2 md:row-span-2" : "col-span-1"
    )}>
      {/* Editorial Image Container */}
      <div className={cn(
        "relative overflow-hidden rounded-[2rem] bg-secondary",
        featured ? "aspect-[4/5] md:aspect-[4/3]" : "aspect-[4/5]"
      )}>
        <img
          src={data.images[activeImage]}
          alt={data.name}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Favorite Button */}
        <div className="absolute top-6 right-6 z-10">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition active:scale-90"
          >
            <Heart 
              className={isFavorite ? "fill-rose-500 text-rose-500" : "text-white"} 
              size={20} 
            />
          </button>
        </div>

        {/* Bottom Overlay for Featured */}
        {featured && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <div className="flex items-center gap-2 text-white/80 text-sm font-medium mb-2">
                <MapPin size={14} />
                {data.region}
             </div>
             <h3 className="text-3xl font-black text-white leading-tight">
                {data.name}
             </h3>
          </div>
        )}

        {/* Dots for images - Subtle */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
          {data.images.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "w-1.5 h-1.5 rounded-full transition-all",
                activeImage === i ? "bg-white w-4" : "bg-white/40"
              )}
            />
          ))}
        </div>
      </div>

      {/* Editorial Content Layout */}
      {!featured && (
        <div className="flex flex-col px-1">
          <div className="flex items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="text-lg font-black text-foreground leading-tight tracking-tight group-hover:text-primary transition-colors">
                {data.name}
              </h3>
              <p className="text-sm font-medium text-muted-foreground flex items-center gap-1 mt-1">
                <MapPin size={12} className="text-primary" />
                {data.region}
              </p>
            </div>
            <div className="flex items-center gap-1.5 bg-foreground text-background px-2.5 py-1 rounded-full text-xs font-black">
              <Star size={10} className="fill-current" />
              {data.rating}
            </div>
          </div>

          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-xl font-black text-foreground tracking-tighter">₹{data.price}</span>
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">/ night</span>
          </div>

          {/* Hidden "View Details" text that slides up on hover */}
          <div className="overflow-hidden h-0 group-hover:h-6 transition-all duration-300 mt-2">
            <span className="text-primary text-[10px] uppercase font-black tracking-[0.2em] flex items-center gap-2">
              Explore property <div className="h-px flex-1 bg-primary/30" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
