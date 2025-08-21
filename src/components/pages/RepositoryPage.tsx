'use client'

import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Database, 
  Search, 
  Download,
  Upload,
  FileText,
  Code,
  Settings,
  Folder,
  File,
  GitBranch,
  Calendar
} from "lucide-react";

// Mock repository data
const mockRepositoryData = [
  {
    id: "REPO-001",
    name: "robot-control-firmware",
    type: "firmware",
    version: "v2.1.4",
    size: "45.2 MB",
    lastModified: "2024-01-15 10:30:00",
    author: "Engineering Team",
    description: "Main control firmware for AGV robots",
    status: "stable",
    downloads: 1247
  },
  {
    id: "REPO-002",
    name: "arm-calibration-config",
    type: "config",
    version: "v1.8.2",
    size: "2.1 MB",
    lastModified: "2024-01-14 16:45:00",
    author: "Sarah Johnson",
    description: "Calibration configurations for robotic arms",
    status: "stable",
    downloads: 892
  },
  {
    id: "REPO-003",
    name: "navigation-algorithms",
    type: "software",
    version: "v3.0.1",
    size: "128.7 MB",
    lastModified: "2024-01-13 09:15:00",
    author: "AI Research Team",
    description: "Advanced pathfinding and navigation algorithms",
    status: "beta",
    downloads: 456
  },
  {
    id: "REPO-004",
    name: "safety-protocols",
    type: "documentation",
    version: "v1.5.0",
    size: "8.9 MB",
    lastModified: "2024-01-12 14:20:00",
    author: "Safety Team",
    description: "Comprehensive safety protocols and procedures",
    status: "stable",
    downloads: 2103
  },
  {
    id: "REPO-005",
    name: "diagnostic-tools",
    type: "software",
    version: "v2.3.1",
    size: "67.4 MB",
    lastModified: "2024-01-11 11:30:00",
    author: "DevOps Team",
    description: "Diagnostic and monitoring tools suite",
    status: "stable",
    downloads: 734
  },
  {
    id: "REPO-006",
    name: "ml-vision-models",
    type: "model",
    version: "v1.2.0",
    size: "512.8 MB",
    lastModified: "2024-01-10 08:45:00",
    author: "ML Team",
    description: "Computer vision models for object detection",
    status: "experimental",
    downloads: 289
  },
];

export function RepositoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredRepository = mockRepositoryData.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.author.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = typeFilter === "all" || item.type === typeFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const typeOptions = [
    { value: "all", label: "All Types", count: mockRepositoryData.length },
    { value: "firmware", label: "Firmware", count: mockRepositoryData.filter(i => i.type === "firmware").length },
    { value: "software", label: "Software", count: mockRepositoryData.filter(i => i.type === "software").length },
    { value: "config", label: "Config", count: mockRepositoryData.filter(i => i.type === "config").length },
    { value: "documentation", label: "Docs", count: mockRepositoryData.filter(i => i.type === "documentation").length },
    { value: "model", label: "Models", count: mockRepositoryData.filter(i => i.type === "model").length },
  ];

  const statusOptions = [
    { value: "all", label: "All Status" },
    { value: "stable", label: "Stable" },
    { value: "beta", label: "Beta" },
    { value: "experimental", label: "Experimental" },
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "firmware": return <Code className="h-4 w-4" />;
      case "software": return <FileText className="h-4 w-4" />;
      case "config": return <Settings className="h-4 w-4" />;
      case "documentation": return <File className="h-4 w-4" />;
      case "model": return <Database className="h-4 w-4" />;
      default: return <Folder className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "stable": return "bg-status-online text-white";
      case "beta": return "bg-status-warning text-white";
      case "experimental": return "bg-status-error text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <Database className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Code Repository</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Centralized repository for firmware, software, and configuration files
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
            <Button className="w-full sm:w-auto">
              <GitBranch className="h-4 w-4 mr-2" />
              New Repository
            </Button>
          </div>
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
                  placeholder="Search repositories by name, description, or author..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Type and Status Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Type Filter */}
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Type</label>
                  <div className="flex flex-wrap gap-2">
                    {typeOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant={typeFilter === option.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTypeFilter(option.value)}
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
                  <label className="text-sm font-medium mb-2 block">Status</label>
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

        {/* Results Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Showing {filteredRepository.length} of {mockRepositoryData.length} repositories
          </p>
        </div>

        {/* Repository Grid */}
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRepository.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-2">
                    {getTypeIcon(item.type)}
                    <CardTitle className="text-base">{item.name}</CardTitle>
                  </div>
                  <Badge className={`text-xs ${getStatusColor(item.status)}`}>
                    {item.status}
                  </Badge>
                </div>
                <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                  <span>{item.version}</span>
                  <span>•</span>
                  <span>{item.size}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {item.description}
                </p>

                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>Modified: {new Date(item.lastModified).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Download className="h-3 w-3" />
                    <span>{item.downloads} downloads</span>
                  </div>
                  <div>
                    <span>Author: {item.author}</span>
                  </div>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button size="sm" className="flex-1">
                    <Download className="h-3 w-3 mr-1" />
                    Download
                  </Button>
                  <Button variant="outline" size="sm">
                    View
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredRepository.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Database className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No repositories found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                No repositories match your current filters. Try adjusting your search terms or filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
                  setTypeFilter("all");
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