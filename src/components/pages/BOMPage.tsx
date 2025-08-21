'use client'

import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Search, 
  Download,
  Plus,
  Edit,
  Trash2,
  AlertTriangle,
  CheckCircle,
  Clock
} from "lucide-react";

// Mock BOM data
const mockBOMData = [
  {
    id: "BOM-001",
    partNumber: "SERVO-M750",
    partName: "High-Torque Servo Motor",
    category: "Motors",
    quantity: 24,
    unitCost: 450.00,
    totalCost: 10800.00,
    supplier: "TechMotors Inc.",
    leadTime: "2-3 weeks",
    status: "in-stock",
    lastOrdered: "2024-01-10",
    minStock: 5,
    currentStock: 8
  },
  {
    id: "BOM-002",
    partNumber: "CTRL-PCB-V3",
    partName: "Main Control Board v3.2",
    category: "Electronics",
    quantity: 12,
    unitCost: 280.00,
    totalCost: 3360.00,
    supplier: "CircuitTech Solutions",
    leadTime: "4-6 weeks",
    status: "low-stock",
    lastOrdered: "2024-01-05",
    minStock: 3,
    currentStock: 2
  },
  {
    id: "BOM-003",
    partNumber: "BATT-LI-48V",
    partName: "Lithium Battery Pack 48V",
    category: "Power",
    quantity: 18,
    unitCost: 320.00,
    totalCost: 5760.00,
    supplier: "PowerCell Dynamics",
    leadTime: "1-2 weeks",
    status: "in-stock",
    lastOrdered: "2024-01-12",
    minStock: 4,
    currentStock: 12
  },
  {
    id: "BOM-004",
    partNumber: "SENS-LIDAR-360",
    partName: "360° LiDAR Sensor",
    category: "Sensors",
    quantity: 6,
    unitCost: 1200.00,
    totalCost: 7200.00,
    supplier: "SensorTech Corp",
    leadTime: "6-8 weeks",
    status: "out-of-stock",
    lastOrdered: "2023-12-20",
    minStock: 2,
    currentStock: 0
  },
  {
    id: "BOM-005",
    partNumber: "WHEEL-OMNI-8",
    partName: "Omnidirectional Wheel 8-inch",
    category: "Mechanical",
    quantity: 48,
    unitCost: 85.00,
    totalCost: 4080.00,
    supplier: "MechParts Ltd",
    leadTime: "1-2 weeks",
    status: "in-stock",
    lastOrdered: "2024-01-08",
    minStock: 12,
    currentStock: 36
  },
  {
    id: "BOM-006",
    partNumber: "CAM-STEREO-HD",
    partName: "Stereo HD Camera Module",
    category: "Vision",
    quantity: 12,
    unitCost: 180.00,
    totalCost: 2160.00,
    supplier: "VisionTech Systems",
    leadTime: "3-4 weeks",
    status: "in-stock",
    lastOrdered: "2024-01-07",
    minStock: 3,
    currentStock: 8
  },
];

export function BOMPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredBOM = mockBOMData.filter(item => {
    const matchesSearch = item.partName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categoryOptions = [
    { value: "all", label: "All Categories", count: mockBOMData.length },
    { value: "Motors", label: "Motors", count: mockBOMData.filter(i => i.category === "Motors").length },
    { value: "Electronics", label: "Electronics", count: mockBOMData.filter(i => i.category === "Electronics").length },
    { value: "Power", label: "Power", count: mockBOMData.filter(i => i.category === "Power").length },
    { value: "Sensors", label: "Sensors", count: mockBOMData.filter(i => i.category === "Sensors").length },
    { value: "Mechanical", label: "Mechanical", count: mockBOMData.filter(i => i.category === "Mechanical").length },
    { value: "Vision", label: "Vision", count: mockBOMData.filter(i => i.category === "Vision").length },
  ];

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "in-stock", label: "In Stock" },
    { value: "low-stock", label: "Low Stock" },
    { value: "out-of-stock", label: "Out of Stock" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "in-stock": return <CheckCircle className="h-4 w-4 text-status-online" />;
      case "low-stock": return <AlertTriangle className="h-4 w-4 text-status-warning" />;
      case "out-of-stock": return <AlertTriangle className="h-4 w-4 text-status-error" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-stock": return "bg-status-online text-white";
      case "low-stock": return "bg-status-warning text-white";
      case "out-of-stock": return "bg-status-error text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const totalValue = filteredBOM.reduce((sum, item) => sum + item.totalCost, 0);

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <Package className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Bill of Materials</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Comprehensive parts inventory and cost management
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto">
              <Download className="h-4 w-4 mr-2" />
              Export BOM
            </Button>
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Part
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Parts</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{filteredBOM.length}</div>
              <p className="text-xs text-muted-foreground">
                Unique part numbers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Value</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">${totalValue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                Current inventory value
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Low Stock</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-warning">
                {mockBOMData.filter(item => item.status === "low-stock").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Parts need reordering
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Out of Stock</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-error">
                {mockBOMData.filter(item => item.status === "out-of-stock").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Critical shortage
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Search & Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by part name, number, or supplier..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category and Status Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Category Filter */}
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant={categoryFilter === option.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCategoryFilter(option.value)}
                        className="flex items-center space-x-1"
                      >
                        <span>{option.label}</span>
                        <Badge variant="secondary" className="ml-1 text-xs">
                          {option.count}
                        </Badge>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Status Filter */}
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Stock Status</label>
                  <div className="flex flex-wrap gap-2">
                    {statusOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant={statusFilter === option.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setStatusFilter(option.value)}
                      >
                        {option.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* BOM Table */}
        <Card>
          <CardHeader>
            <CardTitle>Parts Inventory</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <div className="space-y-4">
                {filteredBOM.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex flex-col lg:flex-row lg:items-center space-y-2 lg:space-y-0 lg:space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    {/* Part Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        {getStatusIcon(item.status)}
                        <h3 className="font-medium text-sm sm:text-base">{item.partName}</h3>
                        <Badge variant="outline" className="text-xs">
                          {item.partNumber}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="text-xs">
                          {item.category}
                        </Badge>
                        <span>Supplier: {item.supplier}</span>
                        <span>Lead Time: {item.leadTime}</span>
                      </div>
                    </div>

                    {/* Stock Info */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-sm">
                      <div className="text-center">
                        <div className="font-medium">{item.currentStock}</div>
                        <div className="text-xs text-muted-foreground">Current</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{item.quantity}</div>
                        <div className="text-xs text-muted-foreground">Required</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">${item.unitCost}</div>
                        <div className="text-xs text-muted-foreground">Unit Cost</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">${item.totalCost.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Total</div>
                      </div>
                    </div>

                    {/* Status & Actions */}
                    <div className="flex items-center justify-between lg:justify-end space-x-2">
                      <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                        {item.status.replace('-', ' ')}
                      </Badge>
                      <div className="flex space-x-1">
                        <Button variant="ghost" size="sm">
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Empty State */}
        {filteredBOM.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Package className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No parts found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                No parts match your current filters. Try adjusting your search terms or filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
                  setCategoryFilter("all");
                  setStatusFilter("all");
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </Layout>
  );
}