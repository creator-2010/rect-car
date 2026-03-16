'use client'

import { useState, useMemo } from 'react'
import { carsData, minPrice, maxPrice, minYear, maxYear } from '@/lib/cars-data'
import { FilterOptions } from '@/lib/types'
import { CarCard } from './car-card'
import { CarFilters } from './car-filters'

export function CarListing() {
  const [filters, setFilters] = useState<FilterOptions>({
    minPrice,
    maxPrice,
    selectedBrands: [],
    minYear,
    maxYear,
    selectedFuelTypes: [],
  })

  const filteredCars = useMemo(() => {
    return carsData.filter((car) => {
      // Price filter
      if (car.price < filters.minPrice || car.price > filters.maxPrice) {
        return false
      }

      // Year filter
      if (car.year < filters.minYear || car.year > filters.maxYear) {
        return false
      }

      // Brand filter
      if (
        filters.selectedBrands.length > 0 &&
        !filters.selectedBrands.includes(car.brand)
      ) {
        return false
      }

      // Fuel type filter
      if (
        filters.selectedFuelTypes.length > 0 &&
        !filters.selectedFuelTypes.includes(car.fuelType)
      ) {
        return false
      }

      return true
    })
  }, [filters])

  return (
    <section className="py-12 md:py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Available Vehicles</h2>
          <p className="text-muted-foreground">
            {filteredCars.length} {filteredCars.length === 1 ? 'vehicle' : 'vehicles'} found
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <CarFilters filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Car Grid */}
          <div className="lg:col-span-3">
            {filteredCars.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCars.map((car) => (
                  <CarCard key={car.id} car={car} />
                ))}
              </div>
            ) : (
              <div className="col-span-full py-12 text-center">
                <div className="text-muted-foreground text-lg mb-2">
                  No vehicles match your filters
                </div>
                <p className="text-sm text-muted-foreground">
                  Try adjusting your search criteria to find more results
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
