import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const assets = [
  {
    id: 1,
    kode_bmd: "BMD001",
    kategori: "Perangkat Keras (Hardware)",
    sub_kategori: "Komputer dan Perangkat Personal",
    nama: "Laptop Operasional",
    merk_tipe: "Dell Latitude 7440",
    lokasi: "Ruang Server",
    penanggung_jawab: "Aliyah Alifi",
    dinas: "Dinas Pendidikan",
    tanggal_perolehan: "2024-01-15",
    nilai_perolehan: "15.000.000",
    kondisi: "Baik",
    status: "Aktif",
  },
  {
    id: 2,
    kode_bmd: "BMD002",
    kategori: "Perangkat Keras (Hardware)",
    sub_kategori: "Server & Penyimpanan",
    nama: "Server Database",
    merk_tipe: "HPE ProLiant DL380 Gen10",
    lokasi: "Ruang Data Center",
    penanggung_jawab: "Dedi Pratama",
    dinas: "Dinas Pendidikan",
    tanggal_perolehan: "2022-11-20",
    nilai_perolehan: "85.000.000",
    kondisi: "Rusak Ringan",
    status: "Maintenance",
  },
];

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "aktif":
      return "bg-green-100 text-green-800 border-green-300";
    case "maintenance":
      return "bg-yellow-100 text-yellow-800 border-yellow-300";
    default:
      return "bg-gray-100 text-gray-800 border-gray-300";
  }
};

const CMDBSubCategoryDinas = () => {
  const { category, subcategory } = useParams();
  const navigate = useNavigate();

  const decodedCategory = decodeURIComponent(category || "");
  const decodedSubCategory = decodeURIComponent(subcategory || "");

  // tampilkan hanya aset sesuai kategori & subkategori
  const filteredAssets = assets.filter(
    (a) =>
      a.kategori === decodedCategory && a.sub_kategori === decodedSubCategory
  );

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(`/cmdb-dinas/${encodeURIComponent(decodedCategory)}`)}
          className="text-gray-600 hover:text-gray-900"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <div className="text-sm text-gray-500">{decodedCategory}</div>
          <h1 className="text-4xl font-bold" style={{ color: "#253040" }}>
            {decodedSubCategory}
          </h1>
        </div>
      </div>

      <div className="rounded-lg overflow-hidden shadow-sm mb-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E5E7EB" }}>
        <Table>
          <TableHeader>
            <TableRow style={{ backgroundColor: "#384E66" }}>
              <TableHead className="text-white">Kode BMD</TableHead>
              <TableHead className="text-white">Nama</TableHead>
              <TableHead className="text-white">Merk/Tipe</TableHead>
              <TableHead className="text-white">Lokasi</TableHead>
              <TableHead className="text-white">Penanggung Jawab</TableHead>
              <TableHead className="text-white">Nilai Perolehan</TableHead>
              <TableHead className="text-white">Kondisi</TableHead>
              <TableHead className="text-white">Status</TableHead>
              <TableHead className="text-white">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredAssets.map((a) => (
              <TableRow key={a.id} className="hover:bg-gray-50">
                <TableCell>{a.kode_bmd}</TableCell>
                <TableCell>{a.nama}</TableCell>
                <TableCell>{a.merk_tipe}</TableCell>
                <TableCell>{a.lokasi}</TableCell>
                <TableCell>{a.penanggung_jawab}</TableCell>
                <TableCell>{a.nilai_perolehan}</TableCell>
                <TableCell>{a.kondisi}</TableCell>
                <TableCell>
                  <Badge className={getStatusColor(a.status)}>{a.status}</Badge>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="p-2 hover:bg-gray-100 rounded">
                        <MoreVertical size={18} />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="bg-white">
                      <DropdownMenuItem onClick={() => navigate(`/cmdb-dinas/detail/${a.id}`)}>Detail</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate(`/cmdb-dinas/history/${a.id}`)}>Riwayat</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CMDBSubCategoryDinas;
