import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ImageCarousel from '@/components/ImageCarousel';
import InquiryForm from '@/components/InquiryForm';
import { getPropertyById } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  MapPin,
  Bed,
  Bath,
  Square,
  Calendar,
  Car,
  Share2,
  Heart,
  ArrowLeft,
  CheckCircle2,
  Phone,
  Mail,
  User,
  Home,
  Building2,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const PropertyDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isFavorite, setIsFavorite] = useState(false);

  const property = id ? getPropertyById(id) : undefined;

  if (!property) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex min-h-[60vh] flex-col items-center justify-center">
          <Building2 className="h-16 w-16 text-muted-foreground/50" />
          <h1 className="mt-4 text-2xl font-bold text-foreground">
            Property Not Found
          </h1>
          <p className="mt-2 text-muted-foreground">
            The property you're looking for doesn't exist.
          </p>
          <Button className="mt-6" onClick={() => navigate('/properties')}>
            Browse Properties
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  const formatPrice = (price: number, listingType: string) => {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
    return listingType === 'rent' ? `${formatted}/month` : formatted;
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: property.title,
          text: property.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast({
        title: 'Link copied!',
        description: 'Property link copied to clipboard.',
      });
    }
  };

  const propertyDetails = [
    { icon: Bed, label: 'Bedrooms', value: property.features.bedrooms },
    { icon: Bath, label: 'Bathrooms', value: property.features.bathrooms },
    { icon: Square, label: 'Area', value: `${property.features.area.toLocaleString()} sqft` },
    { icon: Calendar, label: 'Year Built', value: property.features.yearBuilt || 'N/A' },
    { icon: Car, label: 'Parking', value: property.features.parking || 0 },
    { icon: Home, label: 'Type', value: property.type.charAt(0).toUpperCase() + property.type.slice(1) },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <div className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate(-1)}
              className="shrink-0"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              <Link to="/" className="hover:text-primary">
                Home
              </Link>
              <span>/</span>
              <Link to="/properties" className="hover:text-primary">
                Properties
              </Link>
              <span>/</span>
              <span className="text-foreground">{property.title}</span>
            </nav>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Image Carousel */}
            <ImageCarousel images={property.images} title={property.title} />

            {/* Property Header */}
            <div className="mt-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex flex-wrap gap-2">
                    <Badge
                      variant="secondary"
                      className="capitalize"
                    >
                      {property.listingType === 'rent' ? 'For Rent' : 'For Sale'}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                      {property.type}
                    </Badge>
                    {property.featured && (
                      <Badge className="bg-primary text-primary-foreground">
                        Featured
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                    {property.title}
                  </h1>
                  <div className="mt-2 flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>
                      {property.address.street}, {property.address.city},{' '}
                      {property.address.state} {property.address.zipCode}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-primary">
                    {formatPrice(property.price, property.listingType)}
                  </p>
                  <div className="mt-2 flex gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => setIsFavorite(!isFavorite)}
                    >
                      <Heart
                        className={cn(
                          'h-5 w-5',
                          isFavorite && 'fill-destructive text-destructive'
                        )}
                      />
                    </Button>
                    <Button variant="outline" size="icon" onClick={handleShare}>
                      <Share2 className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Property Details Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {propertyDetails.map((detail, index) => (
                <Card key={index}>
                  <CardContent className="flex items-center gap-3 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                      <detail.icon className="h-5 w-5 text-secondary-foreground" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{detail.label}</p>
                      <p className="font-semibold text-foreground">{detail.value}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Separator className="my-6" />

            {/* Description */}
            <div>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Description
              </h2>
              <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                {property.description}
              </p>
            </div>

            <Separator className="my-6" />

            {/* Amenities */}
            <div>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Amenities & Features
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {property.amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            <Separator className="my-6" />

            {/* Map Placeholder */}
            <div>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Location
              </h2>
              <div className="relative aspect-video overflow-hidden rounded-xl bg-muted">
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <MapPin className="h-12 w-12 text-muted-foreground/50" />
                  <p className="mt-2 text-muted-foreground">
                    Map integration placeholder
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {property.address.street}, {property.address.city}
                  </p>
                </div>
              </div>
            </div>

            <Separator className="my-6" />

            {/* Owner Info */}
            <div>
              <h2 className="mb-4 text-xl font-semibold text-foreground">
                Listed By
              </h2>
              <Card>
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-lg font-medium text-primary-foreground">
                    {property.ownerName.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-foreground">
                      {property.ownerName}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Property Owner
                    </p>
                  </div>
                  <Button variant="outline" className="gap-2">
                    <Phone className="h-4 w-4" />
                    Contact
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar - Inquiry Form */}
          <div className="lg:col-span-1">
            <InquiryForm property={property} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PropertyDetail;
