import { MapPin, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface LostItem {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  image: string;
  status: "lost" | "found";
}

interface ItemCardProps {
  item: LostItem;
  onContact: (item: LostItem) => void;
}

export const ItemCard = ({ item, onContact }: ItemCardProps) => {
  return (
    <Card className="overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 hover:shadow-card group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-2 right-2">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            item.status === "lost" 
              ? "bg-destructive text-destructive-foreground" 
              : "bg-primary text-primary-foreground"
          }`}>
            {item.status === "lost" ? "Hilang" : "Ditemukan"}
          </span>
        </div>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg text-foreground line-clamp-1">{item.title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{item.location}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="h-3 w-3" />
          <span>{item.date}</span>
        </div>
        <Button 
          onClick={() => onContact(item)}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all"
        >
          Hubungi Admin
        </Button>
      </div>
    </Card>
  );
};
