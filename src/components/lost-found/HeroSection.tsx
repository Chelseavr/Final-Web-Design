import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "./SearchBar";
import heroBg from "@/assets/hero-bg.jpg";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onUploadClick: () => void;
}

export const HeroSection = ({ searchQuery, onSearchChange, onUploadClick }: HeroSectionProps) => {
  return (
    <div className="relative h-[500px] overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col items-center justify-center text-center space-y-6">
        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
          Lost & Found
        </h1>
        <p className="text-xl md:text-2xl text-gray-200 max-w-2xl">
          Temukan barang hilang Anda atau laporkan barang yang ditemukan
        </p>
        <div className="flex flex-col sm:flex-row gap-4 w-full max-w-3xl">
          <SearchBar value={searchQuery} onChange={onSearchChange} />
          <Button
            onClick={onUploadClick}
            className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 font-semibold flex items-center gap-2 shadow-glow transition-all"
          >
            <Plus className="h-5 w-5" />
            Laporkan Barang
          </Button>
        </div>
      </div>
    </div>
  );
};
