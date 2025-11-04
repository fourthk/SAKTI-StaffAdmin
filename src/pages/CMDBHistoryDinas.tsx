import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";

const historyData = [
  { date: "2024-02-10", action: "Perawatan berkala dilakukan", by: "Aliyah Alifi" },
  { date: "2024-05-15", action: "Penggantian RAM 8GB", by: "Teknisi Dinas TI" },
];

const CMDBHistoryDinas = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-600 mb-6">
        <ArrowLeft size={20} /> Kembali
      </button>

      <h1 className="text-3xl font-bold mb-4" style={{ color: "#253040" }}>Riwayat Aset #{id}</h1>

      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        {historyData.map((h, i) => (
          <div key={i} className="flex items-start gap-3 border-b py-3 last:border-none">
            <Clock size={20} className="text-blue-500 mt-1" />
            <div>
              <p className="text-gray-800">{h.action}</p>
              <p className="text-sm text-gray-500">{h.date} • oleh {h.by}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CMDBHistoryDinas;
