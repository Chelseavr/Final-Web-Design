import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/SearchBar";
import { LocationFilter } from "@/components/LocationFilter";
import { ItemCard, LostItem } from "@/components/ItemCard";
import { ContactModal } from "@/components/ContactModal";
import { UploadItemModal } from "@/components/UploadItemModal";
import heroBg from "@/assets/hero-bg.jpg";

// Sample data
const sampleItems: LostItem[] = [
  {
    id: "1",
    title: "Dompet Kulit Coklat",
    description: "Dompet kulit coklat dengan kartu identitas di dalamnya",
    location: "GK1",
    date: "20 Nov 2025",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop",
    status: "found",
  },
  {
    id: "2",
    title: "iPhone 13 Pro",
    description: "iPhone 13 Pro warna biru dengan casing hitam",
    location: "Asrama Edelweiss",
    date: "19 Nov 2025",
    image: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&h=300&fit=crop",
    status: "lost",
  },
  {
    id: "3",
    title: "Kunci Motor Honda",
    description: "Kunci motor Honda dengan gantungan kunci berwarna merah",
    location: "GA",
    date: "18 Nov 2025",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop",
    status: "found",
  },
  {
    id: "4",
    title: "Laptop ASUS ROG",
    description: "Laptop gaming ASUS ROG dengan tas laptop hitam",
    location: "GK2",
    date: "17 Nov 2025",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=300&fit=crop",
    status: "lost",
  },
  {
    id: "5",
    title: "Kacamata Hitam",
    description: "Kacamata hitam Ray-Ban dengan case coklat",
    location: "Pioneer Chapel",
    date: "16 Nov 2025",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=300&fit=crop",
    status: "found",
  },
  {
    id: "6",
    title: "Tas Ransel Nike",
    description: "Tas ransel Nike warna hitam dengan logo putih",
    location: "Crystal",
    date: "15 Nov 2025",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop",
    status: "lost",
  },
];

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedItem, setSelectedItem] = useState<LostItem | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const filteredItems = sampleItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLocation = selectedLocation === "all" || item.location.toLowerCase().includes(selectedLocation.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const handleContactClick = (item: LostItem) => {
    setSelectedItem(item);
    setIsContactModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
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
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <Button
              onClick={() => setIsUploadModalOpen(true)}
              className="bg-primary hover:bg-primary/90 text-primary-foreground h-14 px-8 font-semibold flex items-center gap-2 shadow-glow transition-all"
            >
              <Plus className="h-5 w-5" />
              Laporkan Barang
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 space-y-12">
        {/* Location Filter */}
        <LocationFilter
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />

        {/* Items Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {selectedLocation === "all" ? "Semua Barang" : `Barang di ${selectedLocation.toUpperCase()}`}
            </h2>
            <p className="text-muted-foreground">
              {filteredItems.length} barang ditemukan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onContact={handleContactClick}
              />
            ))}
          </div>
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                Tidak ada barang ditemukan. Coba kata kunci lain atau ubah filter lokasi.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        item={selectedItem}
      />

      {/* Upload Item Modal */}
      <UploadItemModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </div>
  );
};

export default Index;
