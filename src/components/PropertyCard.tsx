import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Property } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Heart, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  ChevronLeft, 
  ChevronRight 
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PropertyCardProps {
  property: Property;
  onFavorite?: (id: string) => void;
  isFavorite?: boolean;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ 
  property, 
  onFavorite, 
  isFavorite = false 
}) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const formatPrice = (price: number, listingType: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
    return listingType === 'rent' ? `${formatted}/mo` : formatted;
  };

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImage((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onFavorite?.(property.id);
  };

  return (
    <Link to={`/properties/${property.id}`}>
      <Card 
        className="group overflow-hidden card-hover cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Image Section */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={property.images[currentImage]}
            alt={property.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          {/* Badges */}
          <div className="absolute left-3 top-3 flex gap-2">
            <Badge 
              variant="secondary" 
              className="bg-card/90 text-foreground backdrop-blur-sm capitalize"
            >
              {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
            </Badge>
            {property.featured && (
              <Badge className="bg-primary text-primary-foreground">
                Featured
              </Badge>
            )}
          </div>

          {/* Favorite Button */}
          <Button
            size="icon"
            variant="ghost"
            className={cn(
              'absolute right-3 top-3 h-9 w-9 rounded-full bg-card/90 backdrop-blur-sm transition-all hover:bg-card',
              isFavorite && 'text-destructive'
            )}
            onClick={handleFavorite}
          >
            <Heart className={cn('h-5 w-5', isFavorite && 'fill-current')} />
          </Button>

          {/* Image Navigation */}
          {property.images.length > 1 && isHovered && (
            <>
              <Button
                size="icon"
                variant="ghost"
                className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card"
                onClick={prevImage}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="absolute right-2 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card"
                onClick={nextImage}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </>
          )}

          {/* Image Indicators */}
          {property.images.length > 1 && (
            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
              {property.images.map((_, index) => (
                <button
                  key={index}
                  className={cn(
                    'h-1.5 rounded-full transition-all',
                    currentImage === index 
                      ? 'w-4 bg-primary-foreground' 
                      : 'w-1.5 bg-primary-foreground/50'
                  )}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentImage(index);
                  }}
                />
              ))}
            </div>
          )}

          {/* Price Tag */}
          <div className="absolute bottom-3 left-3">
            <span className="text-xl font-bold text-primary-foreground">
              {formatPrice(property.price, property.listingType)}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <CardContent className="p-4">
          <h3 className="mb-2 line-clamp-1 text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
            {property.title}
          </h3>
          
          <div className="mb-3 flex items-center gap-1 text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span className="line-clamp-1 text-sm">
              {property.address.city}, {property.address.state}
            </span>
          </div>

          <p className="line-clamp-2 text-sm text-muted-foreground">
            {property.description}
          </p>
        </CardContent>

        {/* Footer Section */}
        <CardFooter className="border-t bg-muted/30 p-4">
          <div className="flex w-full items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Bed className="h-4 w-4" />
              <span>{property.features.bedrooms} {property.features.bedrooms === 1 ? 'bed' : 'beds'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Bath className="h-4 w-4" />
              <span>{property.features.bathrooms} {property.features.bathrooms === 1 ? 'bath' : 'baths'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Square className="h-4 w-4" />
              <span>{property.features.area.toLocaleString()} sqft</span>
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default PropertyCard;
