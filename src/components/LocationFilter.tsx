import { useState } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import gk1Image from "@/assets/locations/gk1.jpg";
import gk2Image from "@/assets/locations/gk2.jpg";
import gk3Image from "@/assets/locations/gk3.jpg";
import gaImage from "@/assets/locations/ga.jpg";
import edelweissImage from "@/assets/locations/edelweiss.jpg";
import crystalImage from "@/assets/locations/crystal.jpg";
import jasmineImage from "@/assets/locations/jasmine.jpg";
import guesthouseImage from "@/assets/locations/guesthouse.jpg";
import pioneerChapelImage from "@/assets/locations/pioneer-chapel.jpg";

export const locations = [
  { id: "all", name: "Semua Lokasi", image: null },
  { id: "gk1", name: "GK1", image: gk1Image },
  { id: "gk2", name: "GK2", image: gk2Image },
  { id: "gk3", name: "GK3", image: gk3Image },
  { id: "ga", name: "GA", image: gaImage },
  { id: "edelweiss", name: "Asrama Edelweiss", image: edelweissImage },
  { id: "crystal", name: "Crystal", image: crystalImage },
  { id: "jasmine", name: "Jasmine", image: jasmineImage },
  { id: "guesthouse", name: "Guesthouse", image: guesthouseImage },
  { id: "pioneer-chapel", name: "Pioneer Chapel", image: pioneerChapelImage },
];

interface LocationFilterProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
}

export const LocationFilter = ({ selectedLocation, onLocationChange }: LocationFilterProps) => {
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Pilih Lokasi</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {locations.map((location) => (
          <Card
            key={location.id}
            onClick={() => onLocationChange(location.id)}
            className={cn(
              "cursor-pointer overflow-hidden transition-all duration-300 hover:scale-105",
              "bg-card border-border hover:border-primary",
              selectedLocation === location.id && "border-primary shadow-glow"
            )}
          >
            {location.image ? (
              <div className="relative h-32 overflow-hidden">
                <img
                  src={location.image}
                  alt={location.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <p className="absolute bottom-2 left-2 text-sm font-semibold text-white">
                  {location.name}
                </p>
              </div>
            ) : (
              <div className="h-32 flex items-center justify-center bg-secondary">
                <p className="text-sm font-semibold text-foreground">{location.name}</p>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
};
