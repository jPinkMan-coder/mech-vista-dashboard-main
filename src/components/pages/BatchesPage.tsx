'use client'

import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Settings, 
  Search, 
  Play,
  Pause,
  Square,
  Clock,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Calendar,
  BarChart3
} from "lucide-react";

// Mock batch data
const mockBatchData = [
  {
    id: "BATCH-001",
    name: "AGV Fleet Calibration",
    description: "Weekly calibration routine for all AGV units",
    status: "running",
    progress: 65,
    startTime: "2024-01-15 09:00:00",
    estimatedEnd: "2024-01-15 11:30:00",
    assignedRobots: ["AGV-001", "AGV-002", "AGV-003"],
    totalTasks: 12,
    completedTasks: 8,
    failedTasks: 0,
    priority: "high",
    createdBy: "System Scheduler"
  },
  {
    id: "BATCH-002",
    name: "Assembly Line Maintenance",
    description: "Preventive maintenance for robotic arms",
    status: "completed",
    progress: 100,
    startTime: "2024-01-15 06:00:00",
    estimatedEnd: "2024-01-15 08:00:00",
    assignedRobots: ["ARM-001", "ARM-002"],
    totalTasks: 8,
    completedTasks: 8,
    failedTasks: 0,
    priority: "medium",
    createdBy: "Sarah Johnson"
  },
  {
    id: "BATCH-003",
    name: "Quality Control Inspection",
    description: "Automated quality inspection batch",
    status: "pending",
    progress: 0,
    startTime: "2024-01-15 14:00:00",
    estimatedEnd: "2024-01-15 16:30:00",
    assignedRobots: ["ARM-003"],
    totalTasks: 15,
    completedTasks: 0,
    failedTasks: 0,
    priority: "low",
    createdBy: "Quality Team"
  },
  {
    id: "BATCH-004",
    name: "Emergency Diagnostic Scan",
    description: "Full diagnostic scan after error reports",
    status: "failed",
    progress: 45,
    startTime: "2024-01-15 10:15:00",
    estimatedEnd: "2024-01-15 12:00:00",
    assignedRobots: ["AGV-002", "ARM-002"],
    totalTasks: 10,
    completedTasks: 4,
    failedTasks: 2,
    priority: "critical",
    createdBy: "Emergency System"
  },
  {
    id: "BATCH-005",
    name: "Software Update Deployment",
    description: "Deploy firmware v2.1.4 to all units",
    status: "paused",
    progress: 30,
    startTime: "2024-01-15 08:30:00",
    estimatedEnd: "2024-01-15 10:30:00",
    assignedRobots: ["AGV-001", "ARM-001", "ARM-003"],
    totalTasks: 6,
    completedTasks: 2,
    failedTasks: 0,
    priority: "medium",
    createdBy: "DevOps Team"
  },
];

export function BatchesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const filteredBatches = mockBatchData.filter(batch => {
    const matchesSearch = batch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.createdBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || batch.status === statusFilter;
    const matchesPriority = priorityFilter === "all" || batch.priority === priorityFilter;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const statusOptions = [
    { value: "all", label: "All Status", count: mockBatchData.length },
    { value: "running", label: "Running", count: mockBatchData.filter(b => b.status === "running").length },
    { value: "pending", label: "Pending", count: mockBatchData.filter(b => b.status === "pending").length },
    { value: "completed", label: "Completed", count: mockBatchData.filter(b => b.status === "completed").length },
    { value: "paused", label: "Paused", count: mockBatchData.filter(b => b.status === "paused").length },
    { value: "failed", label: "Failed", count: mockBatchData.filter(b => b.status === "failed").length },
  ];

  const priorityOptions = [
    { value: "all", label: "All Priority" },
    { value: "critical", label: "Critical" },
    { value: "high", label: "High" },
    { value: "medium", label: "Medium" },
    { value: "low", label: "Low" },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "running": return <Play className="h-4 w-4 text-primary" />;
      case "completed": return <CheckCircle className="h-4 w-4 text-status-online" />;
      case "pending": return <Clock className="h-4 w-4 text-muted-foreground" />;
      case "paused": return <Pause className="h-4 w-4 text-status-warning" />;
      case "failed": return <XCircle className="h-4 w-4 text-status-error" />;
      default: return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "running": return "bg-primary text-white";
      case "completed": return "bg-status-online text-white";
      case "pending": return "bg-muted text-muted-foreground";
      case "paused": return "bg-status-warning text-white";
      case "failed": return "bg-status-error text-white";
      default: return "bg-muted text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "text-status-error border-status-error";
      case "high": return "text-status-warning border-status-warning";
      case "medium": return "text-primary border-primary";
      case "low": return "text-muted-foreground border-muted-foreground";
      default: return "text-muted-foreground border-muted-foreground";
    }
  };

  const getActionButtons = (batch: any) => {
    switch (batch.status) {
      case "running":
        return (
          <>
            <Button variant="outline" size="sm">
              <Pause className="h-3 w-3 mr-1" />
              Pause
            </Button>
            <Button variant="outline" size="sm">
              <Square className="h-3 w-3 mr-1" />
              Stop
            </Button>
          </>
        );
      case "paused":
        return (
          <>
            <Button variant="outline" size="sm">
              <Play className="h-3 w-3 mr-1" />
              Resume
            </Button>
            <Button variant="outline" size="sm">
              <Square className="h-3 w-3 mr-1" />
              Stop
            </Button>
          </>
        );
      case "pending":
        return (
          <Button variant="outline" size="sm">
            <Play className="h-3 w-3 mr-1" />
            Start
          </Button>
        );
      case "failed":
        return (
          <Button variant="outline" size="sm">
            <Play className="h-3 w-3 mr-1" />
            Retry
          </Button>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <Settings className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Batch Operations</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Manage and monitor automated batch processes and operations
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button className="w-full sm:w-auto">
              <Play className="h-4 w-4 mr-2" />
              New Batch
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Active Batches</CardTitle>
              <Play className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-primary">
                {mockBatchData.filter(b => b.status === "running").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Currently running
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Completed Today</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-online">
                {mockBatchData.filter(b => b.status === "completed").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Successfully finished
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Pending</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">
                {mockBatchData.filter(b => b.status === "pending").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Waiting to start
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Failed</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-error">
                {mockBatchData.filter(b => b.status === "failed").length}
              </div>
              <p className="text-xs text-muted-foreground">
                Need attention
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
                  placeholder="Search batches by name, description, or creator..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Status and Priority Filters */}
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

                {/* Priority Filter */}
                <div className="flex-1">
                  <label className="text-sm font-medium mb-2 block">Priority</label>
                  <div className="flex flex-wrap gap-2">
                    {priorityOptions.map((option) => (
                      <Button
                        key={option.value}
                        variant={priorityFilter === option.value ? "default" : "outline"}
                        size="sm"
                        onClick={() => setPriorityFilter(option.value)}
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

        {/* Batch List */}
        <div className="grid gap-4 sm:gap-6">
          {filteredBatches.map((batch) => (
            <Card key={batch.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      {getStatusIcon(batch.status)}
                      <CardTitle className="text-base sm:text-lg">{batch.name}</CardTitle>
                      <Badge variant="outline" className="text-xs">
                        {batch.id}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{batch.description}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge 
                      variant="outline"
                      className={`text-xs ${getPriorityColor(batch.priority)}`}
                    >
                      {batch.priority}
                    </Badge>
                    <Badge className={`text-xs ${getStatusColor(batch.status)}`}>
                      {batch.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Progress */}
                {batch.status === "running" || batch.status === "paused" || batch.status === "failed" ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{batch.progress}%</span>
                    </div>
                    <Progress value={batch.progress} className="h-2" />
                  </div>
                ) : null}

                {/* Details Grid */}
                <div className="grid gap-4 grid-cols-2 lg:grid-cols-4 text-sm">
                  <div>
                    <div className="text-muted-foreground">Tasks</div>
                    <div className="font-medium">
                      {batch.completedTasks}/{batch.totalTasks}
                      {batch.failedTasks > 0 && (
                        <span className="text-status-error ml-1">
                          ({batch.failedTasks} failed)
                        </span>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="text-muted-foreground">Robots</div>
                    <div className="font-medium">{batch.assignedRobots.length}</div>
                  </div>

                  <div>
                    <div className="text-muted-foreground">Start Time</div>
                    <div className="font-mono text-xs">
                      {new Date(batch.startTime).toLocaleString()}
                    </div>
                  </div>

                  <div>
                    <div className="text-muted-foreground">Est. End</div>
                    <div className="font-mono text-xs">
                      {new Date(batch.estimatedEnd).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* Assigned Robots */}
                <div>
                  <div className="text-sm text-muted-foreground mb-2">Assigned Robots</div>
                  <div className="flex flex-wrap gap-1">
                    {batch.assignedRobots.map((robotId) => (
                      <Badge key={robotId} variant="secondary" className="text-xs">
                        {robotId}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-border">
                  <div className="text-xs text-muted-foreground">
                    Created by: {batch.createdBy}
                  </div>
                  <div className="flex space-x-2">
                    {getActionButtons(batch)}
                    <Button variant="ghost" size="sm">
                      Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State */}
        {filteredBatches.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Settings className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No batches found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                No batch operations match your current filters. Try adjusting your search terms or filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
                  setStatusFilter("all");
                  setPriorityFilter("all");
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