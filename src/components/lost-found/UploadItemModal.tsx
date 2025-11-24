import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { LOCATIONS } from "@/data/locations";

interface UploadItemModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UploadItemModal = ({ isOpen, onClose }: UploadItemModalProps) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState<"lost" | "found">("lost");
  const [image, setImage] = useState<File | null>(null);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Barang Berhasil Dilaporkan!",
      description: "Laporan Anda akan ditinjau oleh admin.",
    });
    setTitle("");
    setDescription("");
    setLocation("");
    setStatus("lost");
    setImage(null);
    onClose();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-card border-border max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-foreground">Laporkan Barang</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Isi form di bawah untuk melaporkan barang hilang atau ditemukan
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="status" className="text-foreground">Status</Label>
            <Select value={status} onValueChange={(value: "lost" | "found") => setStatus(value)}>
              <SelectTrigger className="bg-secondary border-border text-foreground">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="lost">Hilang</SelectItem>
                <SelectItem value="found">Ditemukan</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="title" className="text-foreground">Nama Barang</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Dompet Kulit Coklat"
              required
              className="bg-secondary border-border text-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description" className="text-foreground">Deskripsi</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan detail barang..."
              rows={3}
              required
              className="bg-secondary border-border text-foreground"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location" className="text-foreground">Lokasi</Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger className="bg-secondary border-border text-foreground">
                <SelectValue placeholder="Pilih lokasi" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                {LOCATIONS.filter(loc => loc.id !== "all").map((loc) => (
                  <SelectItem key={loc.id} value={loc.id}>
                    {loc.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="image" className="text-foreground">Upload Foto</Label>
            <div className="flex items-center gap-2">
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="bg-secondary border-border text-foreground"
              />
              <Upload className="h-5 w-5 text-muted-foreground" />
            </div>
            {image && (
              <p className="text-sm text-muted-foreground">File dipilih: {image.name}</p>
            )}
          </div>
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
            Kirim Laporan
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
