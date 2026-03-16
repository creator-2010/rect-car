'use client'

import { Search } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="bg-gradient-to-br from-primary/10 to-accent/10 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Find Your Perfect Car
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Browse thousands of quality vehicles from trusted dealers. Find the car that matches your lifestyle and budget.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-background rounded-xl shadow-lg p-2 flex items-center gap-2">
            <Search className="w-5 h-5 text-muted-foreground ml-3" />
            <input
              type="text"
              placeholder="Search by brand, model, or location..."
              className="flex-1 bg-background border-0 outline-none text-foreground placeholder-muted-foreground py-3 px-2"
            />
            <button className="bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-opacity font-medium whitespace-nowrap">
              Search
            </button>
          </div>
          
          <div className="flex flex-wrap gap-3 justify-center mt-6">
            <span className="text-sm text-muted-foreground">Popular searches:</span>
            <button className="text-sm px-3 py-1 bg-secondary text-secondary-foreground rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
              Tesla
            </button>
            <button className="text-sm px-3 py-1 bg-secondary text-secondary-foreground rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
              BMW
            </button>
            <button className="text-sm px-3 py-1 bg-secondary text-secondary-foreground rounded-full hover:bg-primary hover:text-primary-foreground transition-colors">
              Under $30k
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
