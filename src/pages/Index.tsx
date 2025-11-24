import { useState } from "react";
import { LostItem } from "@/types";
import { SAMPLE_ITEMS } from "@/data/sampleItems";
import { filterItems } from "@/utils/filters";
import {
  HeroSection,
  LocationFilter,
  ItemsGrid,
  ContactModal,
  UploadItemModal,
} from "@/components/lost-found";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("all");
  const [selectedItem, setSelectedItem] = useState<LostItem | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const filteredItems = filterItems(SAMPLE_ITEMS, searchQuery, selectedLocation);

  const handleContactClick = (item: LostItem) => {
    setSelectedItem(item);
    setIsContactModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <HeroSection
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onUploadClick={() => setIsUploadModalOpen(true)}
      />

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 space-y-12">
        {/* Location Filter */}
        <LocationFilter
          selectedLocation={selectedLocation}
          onLocationChange={setSelectedLocation}
        />

        {/* Items Grid */}
        <ItemsGrid
          items={filteredItems}
          selectedLocation={selectedLocation}
          onContactClick={handleContactClick}
        />
      </div>

      {/* Modals */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        item={selectedItem}
      />

      <UploadItemModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </div>
  );
};

export default Index;
