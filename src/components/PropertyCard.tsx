import { Property } from '@/types/property';
import PropertyImageCarousel from './PropertyImageCarousel';
import PropertyDetails from './PropertyDetails';

interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  return (
    <div
      className="cursor-pointer group"
      onClick={onClick}
    >
      <div className="transition-transform duration-200 group-hover:scale-[1.02]">
        <PropertyImageCarousel
          images={property.images}
          propertyId={property.id}
          badge={property.badge}
        />
      </div>

      <PropertyDetails
        location={property.location}
        title={property.title}
        isSuperhost={property.host.isSuperhost}
        rating={property.rating}
        reviewCount={property.reviewCount}
        price={property.price}
        availableDates={property.availableDates}
      />
    </div>
  );
}
