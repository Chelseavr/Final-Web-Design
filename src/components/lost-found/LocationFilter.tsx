import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { LOCATIONS } from "@/data/locations";

interface LocationFilterProps {
  selectedLocation: string;
  onLocationChange: (location: string) => void;
}

export const LocationFilter = ({ selectedLocation, onLocationChange }: LocationFilterProps) => {
  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mb-6 text-foreground">Pilih Lokasi</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {LOCATIONS.map((location) => (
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
