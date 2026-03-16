'use client'

import { FilterOptions } from '@/lib/types'
import { brands, fuelTypes, minPrice, maxPrice, minYear, maxYear } from '@/lib/cars-data'

interface CarFiltersProps {
  filters: FilterOptions
  onFiltersChange: (filters: FilterOptions) => void
}

export function CarFilters({ filters, onFiltersChange }: CarFiltersProps) {
  const handlePriceChange = (type: 'min' | 'max', value: number) => {
    onFiltersChange({
      ...filters,
      [type === 'min' ? 'minPrice' : 'maxPrice']: value,
    })
  }

  const handleYearChange = (type: 'min' | 'max', value: number) => {
    onFiltersChange({
      ...filters,
      [type === 'min' ? 'minYear' : 'maxYear']: value,
    })
  }

  const handleBrandToggle = (brand: string) => {
    const updated = filters.selectedBrands.includes(brand)
      ? filters.selectedBrands.filter(b => b !== brand)
      : [...filters.selectedBrands, brand]
    onFiltersChange({ ...filters, selectedBrands: updated })
  }

  const handleFuelTypeToggle = (fuel: string) => {
    const updated = filters.selectedFuelTypes.includes(fuel)
      ? filters.selectedFuelTypes.filter(f => f !== fuel)
      : [...filters.selectedFuelTypes, fuel]
    onFiltersChange({ ...filters, selectedFuelTypes: updated })
  }

  return (
    <div className="bg-card rounded-lg shadow-md p-6 h-fit sticky top-24">
      <h2 className="text-xl font-bold text-foreground mb-6">Filters</h2>

      {/* Price Range */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-4">Price Range</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground block mb-1">
              Min: ${filters.minPrice.toLocaleString()}
            </label>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={filters.minPrice}
              onChange={(e) => handlePriceChange('min', parseInt(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground block mb-1">
              Max: ${filters.maxPrice.toLocaleString()}
            </label>
            <input
              type="range"
              min={minPrice}
              max={maxPrice}
              value={filters.maxPrice}
              onChange={(e) => handlePriceChange('max', parseInt(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      </div>

      {/* Year Range */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-4">Year</h3>
        <div className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground block mb-1">
              Min: {filters.minYear}
            </label>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              value={filters.minYear}
              onChange={(e) => handleYearChange('min', parseInt(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground block mb-1">
              Max: {filters.maxYear}
            </label>
            <input
              type="range"
              min={minYear}
              max={maxYear}
              value={filters.maxYear}
              onChange={(e) => handleYearChange('max', parseInt(e.target.value))}
              className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      </div>

      {/* Fuel Type */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-4">Fuel Type</h3>
        <div className="space-y-2">
          {fuelTypes.map((fuel) => (
            <label key={fuel} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.selectedFuelTypes.includes(fuel)}
                onChange={() => handleFuelTypeToggle(fuel)}
                className="w-4 h-4 rounded accent-primary cursor-pointer"
              />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors capitalize">
                {fuel}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div className="mb-8">
        <h3 className="text-sm font-semibold text-foreground mb-4">Brand</h3>
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {brands.map((brand) => (
            <label key={brand} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={filters.selectedBrands.includes(brand)}
                onChange={() => handleBrandToggle(brand)}
                className="w-4 h-4 rounded accent-primary cursor-pointer"
              />
              <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                {brand}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Button */}
      <button
        onClick={() =>
          onFiltersChange({
            minPrice,
            maxPrice,
            selectedBrands: [],
            minYear,
            maxYear,
            selectedFuelTypes: [],
          })
        }
        className="w-full px-4 py-2 border border-border text-foreground rounded-lg hover:bg-secondary transition-colors font-medium text-sm"
      >
        Reset Filters
      </button>
    </div>
  )
}
