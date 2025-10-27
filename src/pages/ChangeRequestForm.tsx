import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

const ChangeRequestForm = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    jenisPerubahan: "",
    alasan: "",
    tujuan: "",
    kategoriTerdampak: "",
    asetTerdampak: "",
    tanggalPelaksanaan: "",
  });

  // Asset options based on category
  const assetsByCategory: Record<string, string[]> = {
    "Infrastructure": ["Rack-01", "Rack-02", "Server-DB-01", "Server-DB-02"],
    "Server": ["Server-DB-01", "Server-DB-02", "Server-Web-01", "Server-App-01"],
    "Network Device": ["Router-Main-01", "Switch-Core-01", "Firewall-01"],
    "Storage System": ["Storage-SAN-01", "Storage-NAS-01"],
    "Operating System": ["Windows Server 2019", "Ubuntu Server 22.04", "CentOS 8"],
    "Database": ["MySQL 8.0", "PostgreSQL 14", "Oracle 19c"],
    "PC/Workstation": ["PC-ADM-001", "PC-FIN-001", "PC-HR-001"],
    "Printer": ["Printer-ADM-01", "Printer-FIN-01"],
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.jenisPerubahan || !formData.alasan || !formData.tujuan || 
        !formData.kategoriTerdampak || !formData.asetTerdampak || !formData.tanggalPelaksanaan) {
      toast({
        title: "Error",
        description: "Mohon lengkapi semua field yang diperlukan",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Berhasil",
      description: "Permohonan perubahan telah diajukan",
    });
    
    navigate("/");
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          onClick={() => navigate("/")}
          className="hover:bg-accent"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>
      </div>

      <h1 className="text-5xl font-bold text-primary">Form Permohonan Perubahan</h1>

      <Card className="border-border shadow-sm max-w-4xl">
        <CardHeader>
          <CardTitle className="text-2xl">Tambah Perubahan Baru</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Jenis Perubahan */}
            <div className="space-y-2">
              <Label htmlFor="jenisPerubahan">
                Jenis Perubahan <span className="text-destructive">*</span>
              </Label>
              <Input
                id="jenisPerubahan"
                placeholder="Contoh: Infrastructure Update, Software Update"
                value={formData.jenisPerubahan}
                onChange={(e) => setFormData({ ...formData, jenisPerubahan: e.target.value })}
                className="w-full"
              />
            </div>

            {/* Alasan */}
            <div className="space-y-2">
              <Label htmlFor="alasan">
                Alasan <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="alasan"
                placeholder="Jelaskan alasan perubahan yang diajukan"
                value={formData.alasan}
                onChange={(e) => setFormData({ ...formData, alasan: e.target.value })}
                className="min-h-24 w-full"
              />
            </div>

            {/* Tujuan */}
            <div className="space-y-2">
              <Label htmlFor="tujuan">
                Tujuan <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="tujuan"
                placeholder="Jelaskan tujuan dari perubahan ini"
                value={formData.tujuan}
                onChange={(e) => setFormData({ ...formData, tujuan: e.target.value })}
                className="min-h-24 w-full"
              />
            </div>

            {/* Kategori Terdampak */}
            <div className="space-y-2">
              <Label htmlFor="kategoriTerdampak">
                Kategori Terdampak <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.kategoriTerdampak}
                onValueChange={(value) => setFormData({ ...formData, kategoriTerdampak: value, asetTerdampak: "" })}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Pilih kategori terdampak" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Infrastructure">Infrastructure</SelectItem>
                  <SelectItem value="Server">Server</SelectItem>
                  <SelectItem value="Network Device">Network Device</SelectItem>
                  <SelectItem value="Storage System">Storage System</SelectItem>
                  <SelectItem value="Operating System">Operating System</SelectItem>
                  <SelectItem value="Database">Database</SelectItem>
                  <SelectItem value="PC/Workstation">PC/Workstation</SelectItem>
                  <SelectItem value="Printer">Printer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Aset Terdampak */}
            <div className="space-y-2">
              <Label htmlFor="asetTerdampak">
                Aset Terdampak <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.asetTerdampak}
                onValueChange={(value) => setFormData({ ...formData, asetTerdampak: value })}
                disabled={!formData.kategoriTerdampak}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={formData.kategoriTerdampak ? "Pilih aset terdampak" : "Pilih kategori terlebih dahulu"} />
                </SelectTrigger>
                <SelectContent>
                  {formData.kategoriTerdampak && assetsByCategory[formData.kategoriTerdampak]?.map((asset) => (
                    <SelectItem key={asset} value={asset}>
                      {asset}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Tanggal Pelaksanaan */}
            <div className="space-y-2">
              <Label htmlFor="tanggalPelaksanaan">
                Tanggal Pelaksanaan <span className="text-destructive">*</span>
              </Label>
              <Input
                id="tanggalPelaksanaan"
                type="date"
                value={formData.tanggalPelaksanaan}
                onChange={(e) => setFormData({ ...formData, tanggalPelaksanaan: e.target.value })}
                className="w-full"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Simpan Perubahan
              </Button>
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
              >
                Batal
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChangeRequestForm;
