import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FileText, 
  Clock, 
  Settings, 
  Database,
  Network,
  Calendar,
  Search,
  Plus
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const infoCards = [
    {
      title: "Aset Aktif",
      value: "2055",
      icon: Database,
      color: "bg-blue-50 text-blue-600",
      iconBg: "bg-blue-100",
    },
    {
      title: "Permohonan Diproses",
      value: "20",
      icon: Clock,
      color: "bg-yellow-50 text-yellow-600",
      iconBg: "bg-yellow-100",
    },
    {
      title: "Perubahan Dilakukan",
      value: "5",
      icon: Settings,
      color: "bg-green-50 text-green-600",
      iconBg: "bg-green-100",
    },
  ];

  const scheduleChanges = [
    { date: "25 Okt 2025, 09:00", description: "Update konfigurasi jaringan kantor." },
    { date: "26 Okt 2025, 14:30", description: "Penyesuaian lisensi software staff administrasi." },
  ];

  const scheduleMaintenance = [
    { date: "27 Okt 2025, 10:00", description: "Pemeliharaan server utama." },
    { date: "29 Okt 2025, 08:00", description: "Pemeriksaan perangkat printer divisi keuangan." },
  ];

  const requestChanges = [
    {
      id: "CHG-001",
      type: "Infrastructure Update",
      reason: "Peningkatan kapasitas server",
      category: "Server",
      asset: "Server-DB-01",
      department: "IT Operations",
      date: "2025-01-20",
      status: "Diproses",
    },
    {
      id: "CHG-002",
      type: "Software Update",
      reason: "Update sistem operasi",
      category: "Operating System",
      asset: "Windows Server 2019",
      department: "IT Operations",
      date: "2025-01-22",
      status: "Selesai",
    },
    {
      id: "CHG-003",
      type: "Network Configuration",
      reason: "Optimasi bandwidth",
      category: "Network Device",
      asset: "Router-Main-01",
      department: "Network Team",
      date: "2025-01-25",
      status: "Diproses",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Diproses":
        return "bg-yellow-100 text-yellow-700 hover:bg-yellow-100";
      case "Selesai":
        return "bg-green-100 text-green-700 hover:bg-green-100";
      case "Ditolak":
        return "bg-red-100 text-red-700 hover:bg-red-100";
      default:
        return "bg-gray-100 text-gray-700 hover:bg-gray-100";
    }
  };

  const filteredRequests = requestChanges.filter((request) => {
    const matchesSearch = 
      request.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      request.department.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = 
      statusFilter === "all" || 
      request.status.toLowerCase() === statusFilter.toLowerCase();
    
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8">
      <h1 className="text-5xl font-bold text-primary">Dashboard</h1>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {infoCards.map((card, index) => (
          <Card key={index} className="border-border shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-medium">{card.title}</p>
                  <p className="text-4xl font-bold text-foreground">{card.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${card.iconBg}`}>
                  <card.icon className={`h-6 w-6 ${card.color.split(' ')[1]}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Timeline Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jadwal Perubahan */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Calendar className="h-5 w-5 text-primary" />
              Jadwal Perubahan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduleChanges.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                      <Clock className="h-5 w-5 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-semibold text-primary">{item.date}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Jadwal Pemeliharaan */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Network className="h-5 w-5 text-primary" />
              Jadwal Pemeliharaan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduleMaintenance.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                      <Settings className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-semibold text-primary">{item.date}</p>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Request Change Table */}
      <Card className="border-border shadow-sm">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <CardTitle className="text-2xl">Request Change</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-40 bg-primary text-primary-foreground">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Semua</SelectItem>
                  <SelectItem value="diproses">Diproses</SelectItem>
                  <SelectItem value="selesai">Selesai</SelectItem>
                  <SelectItem value="ditolak">Ditolak</SelectItem>
                </SelectContent>
              </Select>
              <Button 
                onClick={() => navigate("/change-request/form")}
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                <Plus className="h-4 w-4 mr-2" />
                Tambah Perubahan
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-primary hover:bg-primary">
                  <TableHead className="text-primary-foreground font-semibold">ID Request</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Jenis Perubahan</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Alasan</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Kategori Terdampak</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Aset Terdampak</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Dinas Pengaju</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Tanggal Perubahan</TableHead>
                  <TableHead className="text-primary-foreground font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.length > 0 ? (
                  filteredRequests.map((request) => (
                    <TableRow key={request.id}>
                      <TableCell className="font-medium">{request.id}</TableCell>
                      <TableCell>{request.type}</TableCell>
                      <TableCell>{request.reason}</TableCell>
                      <TableCell>{request.category}</TableCell>
                      <TableCell>{request.asset}</TableCell>
                      <TableCell>{request.department}</TableCell>
                      <TableCell>{request.date}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={getStatusColor(request.status)}>
                          {request.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center py-6 text-muted-foreground">
                      Tidak ada data yang ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
