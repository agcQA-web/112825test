import { useState } from 'react';
import { Heart, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface PropertyImageCarouselProps {
  images: string[];
  propertyId: string;
  badge?: string;
}

export default function PropertyImageCarousel({
  images,
  propertyId,
  badge,
}: PropertyImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFavorited, setIsFavorited] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorited(!isFavorited);
  };

  return (
    <div className="relative w-full aspect-square overflow-hidden rounded-xl group">
      {/* Image */}
      <img
        src={images[currentIndex]}
        alt={`Property ${propertyId} - ${currentIndex + 1}`}
        className="w-full h-full object-cover"
      />

      {/* Badge Overlay */}
      {badge && (
        <div className="absolute top-3 left-3 bg-white px-3 py-1 rounded-lg shadow-md">
          <span className="text-xs font-semibold text-gray-800">{badge}</span>
        </div>
      )}

      {/* Favorite Button */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 hover:bg-white hover:scale-110 transition-all"
        onClick={toggleFavorite}
      >
        <Heart
          className={`h-4 w-4 ${
            isFavorited
              ? 'fill-[#FF5A5F] stroke-[#FF5A5F]'
              : 'stroke-gray-700 fill-none'
          }`}
        />
      </Button>

      {/* Navigation Buttons - Show on hover */}
      {images.length > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            className={`absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity ${
              currentIndex === 0 ? 'invisible' : ''
            }`}
            onClick={prevImage}
          >
            <ChevronLeft className="h-4 w-4 text-gray-800" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className={`absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/90 hover:bg-white shadow-md opacity-0 group-hover:opacity-100 transition-opacity ${
              currentIndex === images.length - 1 ? 'invisible' : ''
            }`}
            onClick={nextImage}
          >
            <ChevronRight className="h-4 w-4 text-gray-800" />
          </Button>
        </>
      )}

      {/* Dots Indicator */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 w-1.5 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-white w-2'
                  : 'bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
