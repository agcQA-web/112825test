import { Star } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface PropertyDetailsProps {
  location: string;
  title: string;
  isSuperhost: boolean;
  rating: number;
  reviewCount: number;
  price: number;
  availableDates: string;
}

export default function PropertyDetails({
  location,
  title,
  isSuperhost,
  rating,
  reviewCount,
  price,
  availableDates,
}: PropertyDetailsProps) {
  return (
    <div className="mt-3 space-y-1">
      {/* Location and Superhost */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 truncate pr-2">{location}</h3>
        {isSuperhost && (
          <Badge variant="secondary" className="text-xs font-medium shrink-0">
            Superhost
          </Badge>
        )}
      </div>

      {/* Title */}
      <p className="text-sm text-gray-600 truncate">{title}</p>

      {/* Available Dates */}
      <p className="text-sm text-gray-600">{availableDates}</p>

      {/* Price and Rating */}
      <div className="flex items-center justify-between pt-1">
        <div className="flex items-baseline gap-1">
          <span className="font-semibold text-gray-900">${price}</span>
          <span className="text-sm text-gray-600">night</span>
        </div>

        <div className="flex items-center gap-1">
          <Star className="h-3.5 w-3.5 fill-gray-900 stroke-gray-900" />
          <span className="text-sm font-medium text-gray-900">{rating.toFixed(2)}</span>
          <span className="text-sm text-gray-600">({reviewCount})</span>
        </div>
      </div>
    </div>
  );
}
