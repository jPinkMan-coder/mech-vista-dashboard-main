'use client'

import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Search, 
  Download,
  RefreshCw,
  Filter,
  Calendar
} from "lucide-react";
import { mockRecentLogs } from "@/data/mockData";
import { useState } from "react";

// Extended mock logs for the page
const extendedLogs = [
  ...mockRecentLogs,
  {
    id: "LOG-006",
    timestamp: "2024-01-15 14:18:22",
    level: "INFO",
    robot: "ARM-001",
    message: "Calibration sequence completed successfully",
    source: "Motion Controller",
  },
  {
    id: "LOG-007",
    timestamp: "2024-01-15 14:17:11",
    level: "WARNING",
    robot: "AGV-001",
    message: "Obstacle detected, rerouting",
    source: "Navigation System",
  },
  {
    id: "LOG-008",
    timestamp: "2024-01-15 14:16:45",
    level: "ERROR",
    robot: "ARM-003",
    message: "Tool changer malfunction",
    source: "End Effector",
  },
  {
    id: "LOG-009",
    timestamp: "2024-01-15 14:15:33",
    level: "INFO",
    robot: "AGV-002",
    message: "Docking completed at station B2",
    source: "Docking System",
  },
  {
    id: "LOG-010",
    timestamp: "2024-01-15 14:14:18",
    level: "WARNING",
    robot: "ARM-002",
    message: "Joint temperature above normal range",
    source: "Thermal Monitor",
  },
];

export function LogsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const filteredLogs = extendedLogs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.robot.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.source.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLevel = levelFilter === "all" || log.level === levelFilter;
    
    return matchesSearch && matchesLevel;
  });

  const levelOptions = [
    { value: "all", label: "All Levels", count: extendedLogs.length },
    { value: "ERROR", label: "Error", count: extendedLogs.filter(l => l.level === "ERROR").length },
    { value: "WARNING", label: "Warning", count: extendedLogs.filter(l => l.level === "WARNING").length },
    { value: "INFO", label: "Info", count: extendedLogs.filter(l => l.level === "INFO").length },
  ];

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "ERROR": return "text-status-error border-status-error";
      case "WARNING": return "text-status-warning border-status-warning";
      case "INFO": return "text-status-online border-status-online";
      default: return "";
    }
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <AlertTriangle className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>System Logs</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Real-time error logs and system messages from all robots
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto">
              <Calendar className="h-4 w-4 mr-2" />
              Date Range
            </Button>
            <Button variant="outline" className="w-full sm:w-auto">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button onClick={handleRefresh} disabled={isRefreshing} className="w-full sm:w-auto">
              <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Filters</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search logs by message, robot, or source..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Level Filter */}
              <div className="flex flex-wrap gap-2">
                {levelOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={levelFilter === option.value ? "default" : "outline"}
                    size="sm"
                    onClick={() => setLevelFilter(option.value)}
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
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Showing {filteredLogs.length} of {extendedLogs.length} log entries
          </p>
          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
        </div>

        {/* Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Log Entries</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredLogs.map((log) => (
                <div 
                  key={log.id} 
                  className="flex flex-col sm:flex-row sm:items-start space-y-2 sm:space-y-0 sm:space-x-4 p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  {/* Timestamp */}
                  <div className="w-full sm:w-36 flex-shrink-0">
                    <div className="text-sm font-mono text-muted-foreground">
                      {log.timestamp}
                    </div>
                  </div>

                  {/* Level Badge */}
                  <div className="flex-shrink-0">
                    <Badge 
                      variant="outline"
                      className={`${getLevelColor(log.level)} font-mono text-xs`}
                    >
                      {log.level}
                    </Badge>
                  </div>

                  {/* Robot */}
                  <div className="w-full sm:w-24 flex-shrink-0">
                    <Badge variant="secondary" className="font-mono text-xs">
                      {log.robot}
                    </Badge>
                  </div>

                  {/* Message */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{log.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Source: {log.source}
                    </p>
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
        {filteredLogs.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <AlertTriangle className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No logs found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                No log entries match your current filters. Try adjusting your search terms or level filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
                  setLevelFilter("all");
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