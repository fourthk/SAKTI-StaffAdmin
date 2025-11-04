import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Monitor, Server, Printer, FileCode, Network as NetworkIcon, DatabaseIcon, Building2 } from "lucide-react";

const subcategoriesMap = {
  "Perangkat Keras (Hardware)": [
    { icon: Monitor, label: "Komputer dan Perangkat Personal", count: 2, color: "#3B82F6" },
    { icon: Server, label: "Server & Penyimpanan", count: 1, color: "#8B5CF6" },
    { icon: Printer, label: "Perangkat Cetak dan Input", count: 1, color: "#10B981" },
  ],
  "Perangkat Lunak (Software)": [
    { icon: FileCode, label: "Aplikasi Produktivitas", count: 1, color: "#3B82F6" },
    { icon: FileCode, label: "Sistem Operasi", count: 1, color: "#10B981" },
  ],
  "Jaringan & Infrastruktur TI": [
    { icon: NetworkIcon, label: "Perangkat Router dan Access Point", count: 2, color: "#06B6D4" },
  ],
   "Data & Informasi": [
    { icon: DatabaseIcon, label: "Database", count: 1, color: "#06B6D4" },
  ],
  "Bangunan & Fasilitas" : [
    { icon: Building2, label: "Gedung dan Ruangan", count: 2, color: "#64748B" },
  ],
};

const CMDBCategoryDinas = () => {
  const { category } = useParams();
  const navigate = useNavigate();

  const decodedCategory = decodeURIComponent(category || "");
  const subcategories = subcategoriesMap[decodedCategory] || [];

  return (
    <div>
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate("/cmdb-dinas")} className="text-gray-600 hover:text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-4xl font-bold" style={{ color: "#253040" }}>{decodedCategory}</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subcategories.map((sub) => (
          <button
            key={sub.label}
            onClick={() =>
              navigate(`/cmdb-dinas/${encodeURIComponent(decodedCategory)}/${encodeURIComponent(sub.label)}`)
            }
            className="rounded-lg p-6 flex items-center gap-4 shadow-sm hover:shadow-md hover:scale-105 transition-all text-left"
            style={{ backgroundColor: "#FDFDFD", border: "1px solid #384E66" }}
          >
            <div className="p-3 rounded-lg" style={{ backgroundColor: sub.color + "20" }}>
              <sub.icon size={28} style={{ color: sub.color }} />
            </div>
            <div>
              <div className="text-3xl font-bold" style={{ color: "#384E66" }}>{sub.count}</div>
              <div className="text-sm text-gray-600">{sub.label}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CMDBCategoryDinas;
