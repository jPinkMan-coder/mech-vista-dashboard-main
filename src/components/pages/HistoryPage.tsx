'use client'

import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  History, 
  Search, 
  Calendar,
  Download,
  Filter,
  Clock,
  User,
  Settings
} from "lucide-react";

// Mock historical data
const mockHistoryData = [
  {
    id: "HIST-001",
    timestamp: "2024-01-15 14:30:22",
    robot: "AGV-001",
    action: "Task Completed",
    details: "Transport task from Station A to Station B completed successfully",
    user: "System",
    duration: "5m 32s",
    status: "success"
  },
  {
    id: "HIST-002",
    timestamp: "2024-01-15 14:25:15",
    robot: "ARM-002",
    action: "Maintenance Started",
    details: "Scheduled maintenance routine initiated by operator",
    user: "John Smith",
    duration: "45m 12s",
    status: "in-progress"
  },
  {
    id: "HIST-003",
    timestamp: "2024-01-15 14:20:08",
    robot: "AGV-002",
    action: "Error Resolved",
    details: "Battery low warning cleared after charging cycle",
    user: "System",
    duration: "2h 15m",
    status: "success"
  },
  {
    id: "HIST-004",
    timestamp: "2024-01-15 14:15:45",
    robot: "ARM-001",
    action: "Configuration Changed",
    details: "Updated motion parameters for improved precision",
    user: "Sarah Johnson",
    duration: "12m 8s",
    status: "success"
  },
  {
    id: "HIST-005",
    timestamp: "2024-01-15 14:10:33",
    robot: "AGV-003",
    action: "Emergency Stop",
    details: "Emergency stop triggered due to obstacle detection",
    user: "Safety System",
    duration: "1m 45s",
    status: "warning"
  },
  {
    id: "HIST-006",
    timestamp: "2024-01-15 14:05:12",
    robot: "ARM-003",
    action: "Calibration Completed",
    details: "Weekly calibration routine completed successfully",
    user: "System",
    duration: "25m 30s",
    status: "success"
  },
];

export function HistoryPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateRange, setDateRange] = useState("today");

  const filteredHistory = mockHistoryData.filter(entry => {
    const matchesSearch = entry.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.robot.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         entry.details.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || entry.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    { value: "all", label: "All Status", count: mockHistoryData.length },
    { value: "success", label: "Success", count: mockHistoryData.filter(e => e.status === "success").length },
    { value: "warning", label: "Warning", count: mockHistoryData.filter(e => e.status === "warning").length },
    { value: "in-progress", label: "In Progress", count: mockHistoryData.filter(e => e.status === "in-progress").length },
  ];

  const dateRanges = [
    { value: "today", label: "Today" },
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "custom", label: "Custom Range" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "success": return "text-status-online border-status-online";
      case "warning": return "text-status-warning border-status-warning";
      case "in-progress": return "text-primary border-primary";
      default: return "text-muted-foreground border-border";
    }
  };

  const getActionIcon = (action: string) => {
    if (action.includes("Maintenance")) return <Settings className="h-4 w-4" />;
    if (action.includes("Task")) return <Clock className="h-4 w-4" />;
    if (action.includes("Configuration")) return <Settings className="h-4 w-4" />;
    return <History className="h-4 w-4" />;
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <History className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Activity History</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Complete history of robot activities, maintenance, and system events
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto">
              <Download className="h-4 w-4 mr-2" />
              Export History
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filters & Search</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by action, robot, or details..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Status and Date Filters */}
              <div className="flex flex-col sm:flex-row gap-4">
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

                {/* Date Range Filter */}
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Date Range</label>
                  <div className="flex flex-wrap gap-2">
                    {dateRanges.map((range) => (
                      <Button
                        key={range.value}
                        variant={dateRange === range.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setDateRange(range.value)}
                      >
                        {range.label}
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
            Showing {filteredHistory.length} of {mockHistoryData.length} history entries
          </p>
          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
        </div>

        {/* History Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredHistory.map((entry) => (
                <div 
                  key={entry.id} 
                  className="flex flex-col sm:flex-row sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  {/* Timestamp */}
                  <div className="w-full sm:w-36 flex-shrink-0">
                    <div className="text-sm font-mono text-muted-foreground">
                      {entry.timestamp}
                    </div>
                  </div>

                  {/* Action Icon & Status */}
                  <div className="flex items-center space-x-2 flex-shrink-0">
                    <div className="p-2 rounded-full bg-muted">
                      {getActionIcon(entry.action)}
                    </div>
                    <Badge 
                      variant="outline"
                      className={`${getStatusColor(entry.status)} font-mono text-xs`}
                    >
                      {entry.status}
                    </Badge>
                  </div>

                  {/* Robot */}
                  <div className="flex-shrink-0">
                    <Badge variant="secondary" className="font-mono text-xs">
                      {entry.robot}
                    </Badge>
                  </div>

                  {/* Details */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{entry.action}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {entry.details}
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-xs text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <User className="h-3 w-3" />
                        <span>{entry.user}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>Duration: {entry.duration}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex-shrink-0">
                    <Button variant="ghost" size="sm">
                      Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More */}
            <div className="mt-6 text-center">
              <Button variant="outline">
                Load More Entries
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Empty State */}
        {filteredHistory.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <History className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No history found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                No history entries match your current filters. Try adjusting your search terms or filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setDateRange("today");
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