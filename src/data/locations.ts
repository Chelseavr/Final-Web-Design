import { Location } from "@/types";
import gk1Image from "@/assets/locations/gk1.jpg";
import gk2Image from "@/assets/locations/gk2.jpg";
import gk3Image from "@/assets/locations/gk3.jpg";
import gaImage from "@/assets/locations/ga.jpg";
import edelweissImage from "@/assets/locations/edelweiss.jpg";
import crystalImage from "@/assets/locations/crystal.jpg";
import jasmineImage from "@/assets/locations/jasmine.jpg";
import guesthouseImage from "@/assets/locations/guesthouse.jpg";
import pioneerChapelImage from "@/assets/locations/pioneer-chapel.jpg";

export const LOCATIONS: Location[] = [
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

export const getLocationById = (id: string): Location | undefined => {
  return LOCATIONS.find((location) => location.id === id);
};

export const getLocationName = (id: string): string => {
  const location = getLocationById(id);
  return location?.name || id;
};
