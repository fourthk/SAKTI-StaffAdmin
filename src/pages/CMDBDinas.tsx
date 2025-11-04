import { useNavigate } from "react-router-dom";
import { HardDrive, FileCode, Network } from "lucide-react";

const CMDBDinas = () => {
  const navigate = useNavigate();

  const categories = [
    { icon: HardDrive, count: 4, label: "Perangkat Keras (Hardware)", color: "#3B82F6" },
    { icon: FileCode, count: 2, label: "Perangkat Lunak (Software)", color: "#10B981" },
    { icon: Network, count: 2, label: "Jaringan & Infrastruktur TI", color: "#8B5CF6" },
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold mb-8" style={{ color: "#253040" }}>
        CMDB – Pengelola Dinas
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <button
            key={cat.label}
            onClick={() =>
              navigate(`/cmdb-dinas/${encodeURIComponent(cat.label)}`)
            }
            className="rounded-lg p-6 flex items-center gap-4 shadow-sm hover:shadow-md hover:scale-105 transition-all text-left"
            style={{ backgroundColor: "#FDFDFD", border: "1px solid #384E66" }}
          >
            <div className="p-3 rounded-lg" style={{ backgroundColor: cat.color + "20" }}>
              <cat.icon size={32} style={{ color: cat.color }} />
            </div>
            <div>
              <div className="text-4xl font-bold" style={{ color: "#384E66" }}>
                {cat.count}
              </div>
              <div className="text-sm text-gray-600">{cat.label}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CMDBDinas;
