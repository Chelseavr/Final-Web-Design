import { LostItem } from "@/types";

export const filterItems = (
  items: LostItem[],
  searchQuery: string,
  selectedLocation: string
): LostItem[] => {
  return items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesLocation =
      selectedLocation === "all" ||
      item.location.toLowerCase().includes(selectedLocation.toLowerCase());
    
    return matchesSearch && matchesLocation;
  });
};
