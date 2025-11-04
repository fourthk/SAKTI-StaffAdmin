import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const CMDBDetailDinas = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const asset = {
    kode_bmd: "BMD001",
    nama: "Laptop Operasional",
    merk_tipe: "Dell Latitude 7440",
    lokasi: "Ruang Server",
    penanggung_jawab: "Aliyah Alifi",
    dinas: "Dinas Komunikasi dan Informatika",
    tanggal_perolehan: "2024-01-15",
    nilai_perolehan: "15.000.000",
    kondisi: "Baik",
    status: "Aktif",
    barcode_rfid: "BR-001",
    lampiran: ["laptop.jpg"],
  };

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 mb-6">
        <ArrowLeft size={20} /> Kembali
      </button>
      <h1 className="text-3xl font-bold mb-4" style={{ color: "#253040" }}>Detail Aset</h1>

      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        {Object.entries(asset).map(([key, value]) => (
          <div key={key} className="flex justify-between py-2 border-b last:border-none">
            <span className="font-medium capitalize text-gray-600">{key.replace(/_/g, " ")}</span>
            <span>{Array.isArray(value) ? value.join(", ") : value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CMDBDetailDinas;
