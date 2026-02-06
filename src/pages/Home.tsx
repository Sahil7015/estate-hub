import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import SearchFilters from '@/components/SearchFilters';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { mockProperties, getFeaturedProperties } from '@/data/mockData';
import { PropertyFilters } from '@/types';
import { 
  Building2, 
  Users, 
  Award, 
  TrendingUp, 
  ArrowRight,
  CheckCircle2,
  Star,
  MapPin
} from 'lucide-react';

const Home: React.FC = () => {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const featuredProperties = getFeaturedProperties();

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  };

  const stats = [
    { icon: Building2, value: '2,500+', label: 'Properties Listed' },
    { icon: Users, value: '10,000+', label: 'Happy Clients' },
    { icon: Award, value: '15+', label: 'Years Experience' },
    { icon: TrendingUp, value: '98%', label: 'Success Rate' },
  ];

  const features = [
    'Verified property listings',
    'Virtual tours available',
    '24/7 customer support',
    'Secure transactions',
    'Expert market insights',
    'Easy financing options',
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="text-center">
            <Badge className="mb-4 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
              #1 Real Estate Platform
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground sm:text-5xl lg:text-6xl">
              Find Your Dream Home
              <br />
              <span className="text-primary-foreground/80">With Ease</span>
            </h1>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-primary-foreground/80">
              Discover thousands of properties for sale and rent. From luxury villas to cozy apartments, 
              we have the perfect home waiting for you.
            </p>
            
            {/* Hero Search */}
            <div className="mx-auto max-w-4xl">
              <SearchFilters
                filters={filters}
                onFilterChange={setFilters}
                onClearFilters={() => setFilters({})}
                variant="hero"
              />
            </div>

            {/* Quick Stats */}
            <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center rounded-xl bg-primary-foreground/10 p-4 backdrop-blur-sm"
                >
                  <stat.icon className="mb-2 h-6 w-6 text-primary-foreground" />
                  <span className="text-2xl font-bold text-primary-foreground">
                    {stat.value}
                  </span>
                  <span className="text-sm text-primary-foreground/70">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              className="fill-background"
            />
          </svg>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div>
              <Badge className="mb-2">Featured Listings</Badge>
              <h2 className="text-3xl font-bold text-foreground">
                Premium Properties
              </h2>
            </div>
            <Button variant="outline" asChild>
              <Link to="/properties" className="gap-2">
                View All Properties
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onFavorite={toggleFavorite}
                isFavorite={favorites.includes(property.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-muted py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Badge className="mb-4">Why Choose Us</Badge>
              <h2 className="mb-6 text-3xl font-bold text-foreground lg:text-4xl">
                The Trusted Name in Real Estate
              </h2>
              <p className="mb-8 text-lg text-muted-foreground">
                With over 15 years of experience, we've helped thousands of families find their 
                perfect home. Our dedicated team of experts ensures a smooth and transparent 
                property buying experience.
              </p>
              
              <div className="grid gap-3 sm:grid-cols-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex gap-4">
                <Button asChild className="gradient-primary shadow-primary">
                  <Link to="/properties">Browse Properties</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-4 -top-4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
              <div className="absolute -bottom-4 -right-4 h-72 w-72 rounded-full bg-accent/10 blur-3xl" />
              <div className="relative grid gap-4 sm:grid-cols-2">
                <img
                  src="https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=400&h=500&fit=crop"
                  alt="Luxury home exterior"
                  className="rounded-2xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=500&fit=crop"
                  alt="Modern interior"
                  className="mt-8 rounded-2xl shadow-lg sm:mt-12"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <Badge className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl font-bold text-foreground">
              What Our Clients Say
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Home Buyer',
                content: 'EstateHub made finding our dream home so easy. The team was professional and helped us every step of the way.',
                rating: 5,
              },
              {
                name: 'Michael Chen',
                role: 'Property Investor',
                content: 'The best platform for property investment. I\'ve found multiple great deals and the analytics are incredibly helpful.',
                rating: 5,
              },
              {
                name: 'Emily Davis',
                role: 'First-time Renter',
                content: 'As a first-time renter, I was nervous about the process. EstateHub\'s support team guided me through everything.',
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="rounded-2xl bg-card p-6 shadow-lg border animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4 flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-warning text-warning" />
                  ))}
                </div>
                <p className="mb-4 text-muted-foreground">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="gradient-primary py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="mb-4 text-3xl font-bold text-primary-foreground lg:text-4xl">
            Ready to Find Your Perfect Property?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-primary-foreground/80">
            Join thousands of satisfied customers who found their dream home with us.
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              asChild
            >
              <Link to="/properties">Browse Properties</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link to="/register">List Your Property</Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
