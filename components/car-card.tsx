'use client'

import { Car } from '@/lib/types'
import { MapPin, Gauge, DollarSign, Calendar } from 'lucide-react'
import Image from 'next/image'

interface CarCardProps {
  car: Car
}

export function CarCard({ car }: CarCardProps) {
  return (
    <div className="group bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:scale-105 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={car.imageUrl}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
          ${car.price.toLocaleString()}
        </div>
      </div>

      {/* Content Container */}
      <div className="p-4 flex flex-col flex-1">
        {/* Title and Year */}
        <div className="mb-2">
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
            {car.name}
          </h3>
          <p className="text-sm text-muted-foreground">{car.brand}</p>
        </div>

        {/* Car Details Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4 flex-shrink-0" />
            <span>{car.year}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Gauge className="w-4 h-4 flex-shrink-0" />
            <span>{car.mileage.toLocaleString()} mi</span>
          </div>
          <div className="col-span-2 flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span className="truncate">{car.location}</span>
          </div>
        </div>

        {/* Specs */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">
            {car.transmission}
          </span>
          <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">
            {car.fuelType}
          </span>
          <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">
            {car.engineSize}
          </span>
        </div>

        {/* Button */}
        <button className="w-full mt-auto bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity font-medium">
          View Details
        </button>
      </div>
    </div>
  )
}
