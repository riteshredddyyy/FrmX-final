import { useState, useEffect, useCallback } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/design-system";
import { Button } from "@/components/design-system";
import { Badge } from "@/components/design-system";

interface MarketplaceFiltersProps {
  onSearch: (query: string) => void;
  onFilter: (filters: FilterState) => void;
  onSort: (sort: SortOption) => void;
}

export interface FilterState {
  priceRange: [number, number];
  availability: boolean;
  certifications: string[];
  categories: string[];
  freshnessScore: number | null;
  regions: string[];
}

export type SortOption = "price-asc" | "price-desc" | "date-desc" | "popular";

const categories = ["Vegetables", "Fruits", "Grains", "Dairy", "Herbs", "Pulses", "Spices"];
const certifications = ["Organic India", "FSSAI", "ISO 22000", "Fair Trade", "Rainforest Alliance", "GlobalGAP"];
const regions = ["Punjab", "Maharashtra", "Kerala", "Haryana", "Rajasthan", "UP", "Karnataka", "Tamil Nadu", "Gujarat"];

export function MarketplaceFilters({ onSearch, onFilter, onSort }: MarketplaceFiltersProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    priceRange: [0, 10000],
    availability: false,
    certifications: [],
    categories: [],
    freshnessScore: null,
    regions: [],
  });
  const [sortBy, setSortBy] = useState<SortOption>("popular");

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchQuery);
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchQuery, onSearch]);

  const handleFilterChange = useCallback((updates: Partial<FilterState>) => {
    const newFilters = { ...filters, ...updates };
    setFilters(newFilters);
    onFilter(newFilters);
  }, [filters, onFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const clearFilters = () => {
    const resetFilters: FilterState = {
      priceRange: [0, 10000],
      availability: false,
      certifications: [],
      categories: [],
      freshnessScore: null,
      regions: [],
    };
    setFilters(resetFilters);
    onFilter(resetFilters);
  };

  const toggleArrayFilter = (filterKey: 'certifications' | 'categories' | 'regions', value: string) => {
    const currentValues = filters[filterKey];
    const newValues = currentValues.includes(value)
      ? currentValues.filter(v => v !== value)
      : [...currentValues, value];
    handleFilterChange({ [filterKey]: newValues });
  };

  const removeFilter = (filterKey: keyof FilterState, value?: string) => {
    if (filterKey === 'certifications' || filterKey === 'categories' || filterKey === 'regions') {
      handleFilterChange({
        [filterKey]: value ? filters[filterKey].filter((v: string) => v !== value) : []
      });
    } else if (filterKey === 'availability') {
      handleFilterChange({ availability: false });
    } else if (filterKey === 'freshnessScore') {
      handleFilterChange({ freshnessScore: null });
    }
  };

  const activeFilters = [
    ...filters.certifications.map(c => ({ type: 'certifications' as const, value: c, label: c })),
    ...filters.categories.map(c => ({ type: 'categories' as const, value: c, label: c })),
    ...filters.regions.map(r => ({ type: 'regions' as const, value: r, label: r })),
    ...(filters.availability ? [{ type: 'availability' as const, value: 'availability', label: 'In Stock' }] : []),
    ...(filters.freshnessScore !== null ? [{ type: 'freshnessScore' as const, value: 'freshnessScore', label: `Freshness ${filters.freshnessScore}+` }] : []),
  ];
  
  const activeFilterCount = activeFilters.length;

  return (
    <div className="space-y-4">
      {/* Search and Filter Bar */}
      <div className="flex gap-3">
        <form onSubmit={handleSearch} className="flex-1" role="search" aria-label="Search marketplace">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" aria-hidden="true" />
            <Input
              type="text"
              placeholder="Search products, farms, categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
              aria-label="Search products by name, farm, or category"
            />
          </div>
        </form>
        
        <Button
          variant={showFilters ? "primary" : "outline"}
          size="lg"
          onClick={() => setShowFilters(!showFilters)}
          className="relative"
          aria-label={showFilters ? "Hide filters" : "Show filters"}
          aria-expanded={showFilters}
        >
          <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
          Filters
          {activeFilterCount > 0 && (
            <span className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      {/* Sort By */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-slate-700" id="sort-label">Sort by:</span>
          <div className="flex gap-2" role="group" aria-labelledby="sort-label">
            {[
              { value: "popular", label: "Popular" },
              { value: "price-asc", label: "Price: Low to High" },
              { value: "price-desc", label: "Price: High to Low" },
              { value: "date-desc", label: "Latest" },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => {
                  setSortBy(option.value as SortOption);
                  onSort(option.value as SortOption);
                }}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                  sortBy === option.value
                    ? "bg-emerald-600 text-white"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-300"
                }`}
                aria-pressed={sortBy === option.value}
                aria-label={`Sort by ${option.label}`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        {activeFilterCount > 0 && (
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={clearFilters}
            aria-label={`Clear all ${activeFilterCount} filters`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
            Clear all
          </Button>
        )}
      </div>

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap gap-2" role="list" aria-label="Active filters">
          {activeFilters.map((filter, idx) => (
            <Badge
              key={`${filter.type}-${filter.value}-${idx}`}
              variant="default"
              className="pl-3 pr-2 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100 cursor-pointer"
              role="listitem"
            >
              <span className="text-sm font-medium">{filter.label}</span>
              <button
                onClick={() => removeFilter(filter.type, filter.value)}
                className="ml-2 hover:bg-emerald-200 rounded-full p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-1"
                aria-label={`Remove ${filter.label} filter`}
              >
                <X className="w-3 h-3" aria-hidden="true" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {/* Filter Panel */}
      {showFilters && (
        <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 space-y-6">
          {/* Price Range */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Price Range (₹/kg)</h4>
            <div className="flex items-center gap-4">
              <Input
                type="number"
                placeholder="Min"
                value={filters.priceRange[0]}
                onChange={(e) => {
                  const newFilters = {
                    ...filters,
                    priceRange: [parseInt(e.target.value) || 0, filters.priceRange[1]] as [number, number],
                  };
                  setFilters(newFilters);
                  onFilter(newFilters);
                }}
                className="w-24"
              />
              <span className="text-slate-400">—</span>
              <Input
                type="number"
                placeholder="Max"
                value={filters.priceRange[1]}
                onChange={(e) => {
                  const newFilters = {
                    ...filters,
                    priceRange: [filters.priceRange[0], parseInt(e.target.value) || 10000] as [number, number],
                  };
                  setFilters(newFilters);
                  onFilter(newFilters);
                }}
                className="w-24"
              />
            </div>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="availability"
              checked={filters.availability}
              onChange={(e) => handleFilterChange({ availability: e.target.checked })}
              className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
            />
            <label htmlFor="availability" className="text-sm font-medium text-slate-700 cursor-pointer">
              Show only available products (in stock)
            </label>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Categories</h4>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => toggleArrayFilter('categories', category)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filters.categories.includes(category)
                      ? "bg-emerald-600 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Certifications</h4>
            <div className="grid grid-cols-2 gap-2">
              {certifications.map((cert) => (
                <label
                  key={cert}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-white cursor-pointer transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={filters.certifications.includes(cert)}
                    onChange={() => toggleArrayFilter('certifications', cert)}
                    className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500"
                  />
                  <span className="text-sm text-slate-700">{cert}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Freshness Score */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Minimum Freshness Score</h4>
            <div className="flex gap-2">
              {[7, 8, 9].map((score) => (
                <button
                  key={score}
                  onClick={() => handleFilterChange({ freshnessScore: filters.freshnessScore === score ? null : score })}
                  className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    filters.freshnessScore === score
                      ? "bg-emerald-600 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-300"
                  }`}
                >
                  {score}+
                </button>
              ))}
            </div>
          </div>

          {/* Regions */}
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-3">Regions</h4>
            <div className="flex flex-wrap gap-2">
              {regions.map((region) => (
                <button
                  key={region}
                  onClick={() => toggleArrayFilter('regions', region)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    filters.regions.includes(region)
                      ? "bg-emerald-600 text-white"
                      : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-300"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Active Filters */}
      {activeFilterCount > 0 && (
        <div className="flex flex-wrap gap-2">
          {filters.availability && (
            <Badge variant="info">
              Available only
              <button
                onClick={() => {
                  const newFilters = { ...filters, availability: false };
                  setFilters(newFilters);
                  onFilter(newFilters);
                }}
                className="ml-2 hover:text-blue-900"
              >
                <X className="w-3 h-3" />
              </button>
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}
