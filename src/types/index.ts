export interface LostItem {
  id: string;
  title: string;
  description: string;
  location: string;
  date: string;
  image: string;
  status: "lost" | "found";
}

export interface Location {
  id: string;
  name: string;
  image: string | null;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export interface UploadItemFormData {
  title: string;
  description: string;
  location: string;
  status: "lost" | "found";
  image: File | null;
}
