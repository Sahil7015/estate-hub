import React, { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import SearchFilters from '@/components/SearchFilters';
import { mockProperties } from '@/data/mockData';
import { PropertyFilters } from '@/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { LayoutGrid, List, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const Properties: React.FC = () => {
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState('newest');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fId) => fId !== id) : [...prev, id]
    );
  };

  const filteredProperties = useMemo(() => {
    let result = [...mockProperties];

    // Apply filters
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(searchLower) ||
          p.address.city.toLowerCase().includes(searchLower) ||
          p.address.state.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    if (filters.city) {
      result = result.filter((p) => p.address.city === filters.city);
    }

    if (filters.type) {
      result = result.filter((p) => p.type === filters.type);
    }

    if (filters.listingType) {
      result = result.filter((p) => p.listingType === filters.listingType);
    }

    if (filters.minPrice) {
      result = result.filter((p) => p.price >= filters.minPrice!);
    }

    if (filters.maxPrice) {
      result = result.filter((p) => p.price <= filters.maxPrice!);
    }

    if (filters.minBedrooms) {
      result = result.filter((p) => p.features.bedrooms >= filters.minBedrooms!);
    }

    if (filters.minBathrooms) {
      result = result.filter((p) => p.features.bathrooms >= filters.minBathrooms!);
    }

    if (filters.minArea) {
      result = result.filter((p) => p.features.area >= filters.minArea!);
    }

    if (filters.maxArea) {
      result = result.filter((p) => p.features.area <= filters.maxArea!);
    }

    // Apply sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'oldest':
        result.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        break;
      case 'area-asc':
        result.sort((a, b) => a.features.area - b.features.area);
        break;
      case 'area-desc':
        result.sort((a, b) => b.features.area - a.features.area);
        break;
    }

    return result;
  }, [filters, sortBy]);

  const clearFilters = () => {
    setFilters({});
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Page Header */}
      <div className="border-b bg-muted/50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl gradient-primary">
              <Building2 className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Properties
              </h1>
              <p className="text-muted-foreground">
                Find your perfect property from our curated listings
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Filters */}
        <SearchFilters
          filters={filters}
          onFilterChange={setFilters}
          onClearFilters={clearFilters}
        />

        {/* Results Header */}
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-base font-normal">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
            </Badge>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-44">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="area-asc">Area: Small to Large</SelectItem>
                <SelectItem value="area-desc">Area: Large to Small</SelectItem>
              </SelectContent>
            </Select>

            {/* View Toggle */}
            <div className="flex rounded-lg border bg-card p-1">
              <Button
                size="icon"
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                className="h-8 w-8"
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant={viewMode === 'list' ? 'default' : 'ghost'}
                className="h-8 w-8"
                onClick={() => setViewMode('list')}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Properties Grid */}
        {filteredProperties.length > 0 ? (
          <div
            className={cn(
              'mt-8',
              viewMode === 'grid'
                ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
                : 'space-y-4'
            )}
          >
            {filteredProperties.map((property, index) => (
              <div
                key={property.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <PropertyCard
                  property={property}
                  onFavorite={toggleFavorite}
                  isFavorite={favorites.includes(property.id)}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-16 text-center">
            <Building2 className="mx-auto h-16 w-16 text-muted-foreground/50" />
            <h3 className="mt-4 text-xl font-semibold text-foreground">
              No properties found
            </h3>
            <p className="mt-2 text-muted-foreground">
              Try adjusting your filters to see more results.
            </p>
            <Button onClick={clearFilters} className="mt-4">
              Clear All Filters
            </Button>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Properties;
