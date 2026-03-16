export interface Car {
  id: string
  name: string
  brand: string
  price: number
  year: number
  mileage: number
  fuelType: 'petrol' | 'diesel' | 'electric' | 'hybrid'
  location: string
  imageUrl: string
  transmission: 'manual' | 'automatic'
  engineSize: string
}

export interface FilterOptions {
  minPrice: number
  maxPrice: number
  selectedBrands: string[]
  minYear: number
  maxYear: number
  selectedFuelTypes: string[]
}
