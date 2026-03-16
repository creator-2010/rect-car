import { Car } from './types'

export const carsData: Car[] = [
  {
    id: '1',
    name: 'BMW 3 Series',
    brand: 'BMW',
    price: 35000,
    year: 2022,
    mileage: 25000,
    fuelType: 'petrol',
    location: 'New York, NY',
    imageUrl: '/cars/bmw-3-series.jpg',
    transmission: 'automatic',
    engineSize: '2.0L'
  },
  {
    id: '2',
    name: 'Tesla Model 3',
    brand: 'Tesla',
    price: 45000,
    year: 2023,
    mileage: 5000,
    fuelType: 'electric',
    location: 'San Francisco, CA',
    imageUrl: '/cars/tesla-model-3.jpg',
    transmission: 'automatic',
    engineSize: 'Electric'
  },
  {
    id: '3',
    name: 'Mercedes-Benz C-Class',
    brand: 'Mercedes-Benz',
    price: 42000,
    year: 2022,
    mileage: 35000,
    fuelType: 'diesel',
    location: 'Los Angeles, CA',
    imageUrl: '/cars/mercedes-c-class.jpg',
    transmission: 'automatic',
    engineSize: '2.0L'
  },
  {
    id: '4',
    name: 'Toyota Camry',
    brand: 'Toyota',
    price: 28000,
    year: 2021,
    mileage: 45000,
    fuelType: 'hybrid',
    location: 'Chicago, IL',
    imageUrl: '/cars/toyota-camry.jpg',
    transmission: 'automatic',
    engineSize: '2.5L'
  },
  {
    id: '5',
    name: 'Audi A4',
    brand: 'Audi',
    price: 38000,
    year: 2023,
    mileage: 12000,
    fuelType: 'petrol',
    location: 'Miami, FL',
    imageUrl: '/cars/audi-a4.jpg',
    transmission: 'automatic',
    engineSize: '2.0L'
  },
  {
    id: '6',
    name: 'Honda Civic',
    brand: 'Honda',
    price: 24000,
    year: 2020,
    mileage: 55000,
    fuelType: 'petrol',
    location: 'Seattle, WA',
    imageUrl: '/cars/honda-civic.jpg',
    transmission: 'manual',
    engineSize: '1.8L'
  },
  {
    id: '7',
    name: 'Volkswagen Passat',
    brand: 'Volkswagen',
    price: 32000,
    year: 2022,
    mileage: 30000,
    fuelType: 'diesel',
    location: 'Denver, CO',
    imageUrl: '/cars/vw-passat.jpg',
    transmission: 'automatic',
    engineSize: '2.0L'
  },
  {
    id: '8',
    name: 'Porsche 911',
    brand: 'Porsche',
    price: 95000,
    year: 2023,
    mileage: 2000,
    fuelType: 'petrol',
    location: 'Beverly Hills, CA',
    imageUrl: '/cars/porsche-911.jpg',
    transmission: 'automatic',
    engineSize: '3.0L'
  },
  {
    id: '9',
    name: 'Subaru Outback',
    brand: 'Subaru',
    price: 31000,
    year: 2021,
    mileage: 40000,
    fuelType: 'petrol',
    location: 'Portland, OR',
    imageUrl: '/cars/subaru-outback.jpg',
    transmission: 'automatic',
    engineSize: '2.5L'
  },
  {
    id: '10',
    name: 'Nissan Altima',
    brand: 'Nissan',
    price: 27000,
    year: 2020,
    mileage: 50000,
    fuelType: 'petrol',
    location: 'Boston, MA',
    imageUrl: '/cars/nissan-altima.jpg',
    transmission: 'automatic',
    engineSize: '2.5L'
  },
  {
    id: '11',
    name: 'Lexus RX 350',
    brand: 'Lexus',
    price: 52000,
    year: 2023,
    mileage: 8000,
    fuelType: 'petrol',
    location: 'Houston, TX',
    imageUrl: '/cars/lexus-rx350.jpg',
    transmission: 'automatic',
    engineSize: '3.5L'
  },
  {
    id: '12',
    name: 'Mazda CX-5',
    brand: 'Mazda',
    price: 29000,
    year: 2021,
    mileage: 42000,
    fuelType: 'petrol',
    location: 'Phoenix, AZ',
    imageUrl: '/cars/mazda-cx5.jpg',
    transmission: 'automatic',
    engineSize: '2.5L'
  },
  {
    id: '13',
    name: 'Volvo XC90',
    brand: 'Volvo',
    price: 58000,
    year: 2023,
    mileage: 15000,
    fuelType: 'hybrid',
    location: 'Washington, DC',
    imageUrl: '/cars/volvo-xc90.jpg',
    transmission: 'automatic',
    engineSize: '2.0L'
  },
  {
    id: '14',
    name: 'Hyundai Elantra',
    brand: 'Hyundai',
    price: 22000,
    year: 2020,
    mileage: 60000,
    fuelType: 'petrol',
    location: 'Atlanta, GA',
    imageUrl: '/cars/hyundai-elantra.jpg',
    transmission: 'automatic',
    engineSize: '2.0L'
  },
  {
    id: '15',
    name: 'Kia Sorento',
    brand: 'Kia',
    price: 33000,
    year: 2022,
    mileage: 28000,
    fuelType: 'petrol',
    location: 'Dallas, TX',
    imageUrl: '/cars/kia-sorento.jpg',
    transmission: 'automatic',
    engineSize: '2.8L'
  }
]

export const brands = Array.from(new Set(carsData.map(car => car.brand))).sort()
export const fuelTypes = Array.from(new Set(carsData.map(car => car.fuelType))).sort()
export const minPrice = Math.min(...carsData.map(car => car.price))
export const maxPrice = Math.max(...carsData.map(car => car.price))
export const minYear = Math.min(...carsData.map(car => car.year))
export const maxYear = Math.max(...carsData.map(car => car.year))
