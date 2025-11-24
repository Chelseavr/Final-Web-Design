import { LostItem } from "@/types";
import { ItemCard } from "./ItemCard";

interface ItemsGridProps {
  items: LostItem[];
  selectedLocation: string;
  onContactClick: (item: LostItem) => void;
}

export const ItemsGrid = ({ items, selectedLocation, onContactClick }: ItemsGridProps) => {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-foreground">
          {selectedLocation === "all" ? "Semua Barang" : `Barang di ${selectedLocation.toUpperCase()}`}
        </h2>
        <p className="text-muted-foreground">
          {items.length} barang ditemukan
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <ItemCard
            key={item.id}
            item={item}
            onContact={onContactClick}
          />
        ))}
      </div>
      {items.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">
            Tidak ada barang ditemukan. Coba kata kunci lain atau ubah filter lokasi.
          </p>
        </div>
      )}
    </div>
  );
};
