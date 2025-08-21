'use client'

import { Layout } from "@/components/Layout";
import { RobotStatusCard } from "@/components/RobotStatusCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Bot, 
  Search, 
  Filter, 
  Plus,
  Download 
} from "lucide-react";
import { mockRobots } from "@/data/mockData";
import { useState } from "react";

export function RobotsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filteredRobots = mockRobots.filter(robot => {
    const matchesSearch = robot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         robot.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         robot.customer.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || robot.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const statusOptions = [
    { value: "all", label: "All Status", count: mockRobots.length },
    { value: "online", label: "Online", count: mockRobots.filter(r => r.status === "online").length },
    { value: "warning", label: "Warning", count: mockRobots.filter(r => r.status === "warning").length },
    { value: "error", label: "Error", count: mockRobots.filter(r => r.status === "error").length },
    { value: "offline", label: "Offline", count: mockRobots.filter(r => r.status === "offline").length },
  ];

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <Bot className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Robot Fleet</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Manage and monitor all robots in your fleet
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Robot
            </Button>
          </div>
        </div>

        {/* Filters and Search */}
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
                    placeholder="Search robots by name, ID, or customer..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Status Filter */}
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
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm text-muted-foreground">
            Showing {filteredRobots.length} of {mockRobots.length} robots
          </p>
          <Button variant="ghost" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Advanced Filters
          </Button>
        </div>

        {/* Robot Grid */}
        <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredRobots.map((robot) => (
            <RobotStatusCard key={robot.id} robot={robot} />
          ))}
        </div>

        {/* Empty State */}
        {filteredRobots.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Bot className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No robots found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                No robots match your current filters. Try adjusting your search terms or status filters.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm("");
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