import React from 'react';
import { PropertyFilters, PropertyType, ListingType } from '@/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

interface SearchFiltersProps {
  filters: PropertyFilters;
  onFilterChange: (filters: PropertyFilters) => void;
  onClearFilters: () => void;
  variant?: 'hero' | 'inline';
}

const propertyTypes: { value: PropertyType | ''; label: string }[] = [
  { value: '', label: 'All Types' },
  { value: 'house', label: 'House' },
  { value: 'apartment', label: 'Apartment' },
  { value: 'condo', label: 'Condo' },
  { value: 'villa', label: 'Villa' },
  { value: 'land', label: 'Land' },
  { value: 'commercial', label: 'Commercial' },
];

const listingTypes: { value: ListingType | ''; label: string }[] = [
  { value: '', label: 'Buy & Rent' },
  { value: 'sale', label: 'For Sale' },
  { value: 'rent', label: 'For Rent' },
];

const cities = [
  'All Cities',
  'Miami Beach',
  'New York',
  'Austin',
  'San Francisco',
  'San Diego',
  'Chicago',
  'Los Angeles',
  'Seattle',
];

const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onFilterChange,
  onClearFilters,
  variant = 'inline',
}) => {
  const updateFilter = <K extends keyof PropertyFilters>(
    key: K,
    value: PropertyFilters[K]
  ) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const hasActiveFilters = Object.values(filters).some(
    (value) => value !== undefined && value !== ''
  );

  const heroClasses = variant === 'hero' 
    ? 'glass rounded-2xl p-6 shadow-xl' 
    : 'rounded-xl bg-card p-4 border';

  return (
    <div className={heroClasses}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
        {/* Search Input */}
        <div className="flex-1">
          {variant === 'hero' && (
            <Label className="mb-2 block text-sm font-medium">
              Search
            </Label>
          )}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by location, property name..."
              value={filters.search || ''}
              onChange={(e) => updateFilter('search', e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* City Select */}
        <div className="min-w-[160px]">
          {variant === 'hero' && (
            <Label className="mb-2 block text-sm font-medium">
              Location
            </Label>
          )}
          <Select
            value={filters.city || ''}
            onValueChange={(value) => updateFilter('city', value === 'All Cities' ? '' : value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select city" />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Property Type Select */}
        <div className="min-w-[140px]">
          {variant === 'hero' && (
            <Label className="mb-2 block text-sm font-medium">
              Property Type
            </Label>
          )}
          <Select
            value={filters.type || ''}
            onValueChange={(value) => updateFilter('type', value as PropertyType | '')}
          >
            <SelectTrigger>
              <SelectValue placeholder="Property type" />
            </SelectTrigger>
            <SelectContent>
              {propertyTypes.map((type) => (
                <SelectItem key={type.value} value={type.value || 'all'}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Listing Type Select */}
        <div className="min-w-[130px]">
          {variant === 'hero' && (
            <Label className="mb-2 block text-sm font-medium">
              Listing Type
            </Label>
          )}
          <Select
            value={filters.listingType || ''}
            onValueChange={(value) => updateFilter('listingType', value as ListingType | '')}
          >
            <SelectTrigger>
              <SelectValue placeholder="Buy or Rent" />
            </SelectTrigger>
            <SelectContent>
              {listingTypes.map((type) => (
                <SelectItem key={type.value} value={type.value || 'all'}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Advanced Filters Sheet */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" className="gap-2">
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Advanced Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-6 space-y-6">
              {/* Price Range */}
              <div>
                <Label className="mb-3 block">Price Range</Label>
                <div className="flex items-center gap-3">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice || ''}
                    onChange={(e) => updateFilter('minPrice', Number(e.target.value) || undefined)}
                    className="flex-1"
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice || ''}
                    onChange={(e) => updateFilter('maxPrice', Number(e.target.value) || undefined)}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Bedrooms */}
              <div>
                <Label className="mb-3 block">
                  Minimum Bedrooms: {filters.minBedrooms || 'Any'}
                </Label>
                <Slider
                  value={[filters.minBedrooms || 0]}
                  onValueChange={([value]) => updateFilter('minBedrooms', value || undefined)}
                  max={6}
                  step={1}
                />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>Any</span>
                  <span>6+</span>
                </div>
              </div>

              {/* Bathrooms */}
              <div>
                <Label className="mb-3 block">
                  Minimum Bathrooms: {filters.minBathrooms || 'Any'}
                </Label>
                <Slider
                  value={[filters.minBathrooms || 0]}
                  onValueChange={([value]) => updateFilter('minBathrooms', value || undefined)}
                  max={5}
                  step={1}
                />
                <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                  <span>Any</span>
                  <span>5+</span>
                </div>
              </div>

              {/* Area Range */}
              <div>
                <Label className="mb-3 block">Area (sqft)</Label>
                <div className="flex items-center gap-3">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={filters.minArea || ''}
                    onChange={(e) => updateFilter('minArea', Number(e.target.value) || undefined)}
                    className="flex-1"
                  />
                  <span className="text-muted-foreground">to</span>
                  <Input
                    type="number"
                    placeholder="Max"
                    value={filters.maxArea || ''}
                    onChange={(e) => updateFilter('maxArea', Number(e.target.value) || undefined)}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Clear Filters Button */}
              <Button
                variant="outline"
                className="w-full"
                onClick={onClearFilters}
              >
                Clear All Filters
              </Button>
            </div>
          </SheetContent>
        </Sheet>

        {/* Search Button */}
        <Button className="gap-2 gradient-primary shadow-primary">
          <Search className="h-4 w-4" />
          Search
        </Button>

        {/* Clear Filters (inline) */}
        {hasActiveFilters && variant === 'inline' && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onClearFilters}
            className="shrink-0"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
};

export default SearchFilters;
