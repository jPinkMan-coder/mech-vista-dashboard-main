'use client'

import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3, 
  TrendingUp, 
  TrendingDown,
  Clock,
  Zap,
  Target,
  Calendar,
  Download
} from "lucide-react";
import { mockRobots } from "@/data/mockData";

export function PerformancePage() {
  const [timeRange, setTimeRange] = useState("24h");

  // Mock performance data
  const performanceData = mockRobots.map(robot => ({
    ...robot,
    uptime: Math.random() * 100,
    efficiency: Math.random() * 100,
    tasksCompleted: Math.floor(Math.random() * 50) + 10,
    avgResponseTime: Math.random() * 500 + 100,
    errorRate: Math.random() * 5,
    throughput: Math.random() * 100 + 50,
  }));

  const timeRanges = [
    { value: "1h", label: "Last Hour" },
    { value: "24h", label: "Last 24 Hours" },
    { value: "7d", label: "Last 7 Days" },
    { value: "30d", label: "Last 30 Days" },
  ];

  const getPerformanceColor = (value: number, type: string) => {
    switch (type) {
      case 'uptime':
      case 'efficiency':
        if (value > 90) return 'text-status-online';
        if (value > 70) return 'text-status-warning';
        return 'text-status-error';
      case 'errorRate':
        if (value < 1) return 'text-status-online';
        if (value < 3) return 'text-status-warning';
        return 'text-status-error';
      default:
        return 'text-foreground';
    }
  };

  const getTrendIcon = (value: number) => {
    return value > 50 ? 
      <TrendingUp className="h-4 w-4 text-status-online" /> : 
      <TrendingDown className="h-4 w-4 text-status-error" />;
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <BarChart3 className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Performance Analytics</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Detailed performance metrics and analytics for robot fleet
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <Button variant="outline" className="w-full sm:w-auto">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Time Range Selector */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-primary" />
              <span>Time Range</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {timeRanges.map((range) => (
                <Button
                  key={range.value}
                  variant={timeRange === range.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeRange(range.value)}
                >
                  {range.label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Overview */}
        <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Avg Uptime</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-online">
                {(performanceData.reduce((acc, robot) => acc + robot.uptime, 0) / performanceData.length).toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground">
                Fleet average uptime
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Avg Efficiency</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-online">
                {(performanceData.reduce((acc, robot) => acc + robot.efficiency, 0) / performanceData.length).toFixed(1)}%
              </div>
              <p className="text-xs text-muted-foreground">
                Operational efficiency
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Tasks Completed</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">
                {performanceData.reduce((acc, robot) => acc + robot.tasksCompleted, 0)}
              </div>
              <p className="text-xs text-muted-foreground">
                Total tasks completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Avg Error Rate</CardTitle>
              <TrendingDown className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-warning">
                {(performanceData.reduce((acc, robot) => acc + robot.errorRate, 0) / performanceData.length).toFixed(2)}%
              </div>
              <p className="text-xs text-muted-foreground">
                Fleet error rate
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Performance Metrics */}
        <div className="grid gap-4 sm:gap-6">
          {performanceData.map((robot) => (
            <Card key={robot.id}>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="flex items-center space-x-2">
                    <span className="text-base sm:text-lg">{robot.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {robot.id}
                    </Badge>
                  </CardTitle>
                  <Badge className={`text-xs ${
                    robot.status === 'online' ? 'bg-status-online' :
                    robot.status === 'warning' ? 'bg-status-warning' :
                    robot.status === 'error' ? 'bg-status-error' : 'bg-status-offline'
                  } text-white`}>
                    {robot.status}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-3">
                  {/* Uptime */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Uptime</span>
                      {getTrendIcon(robot.uptime)}
                    </div>
                    <div className="space-y-1">
                      <Progress value={robot.uptime} className="h-2" />
                      <span className={`text-sm font-mono ${getPerformanceColor(robot.uptime, 'uptime')}`}>
                        {robot.uptime.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* Efficiency */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Efficiency</span>
                      {getTrendIcon(robot.efficiency)}
                    </div>
                    <div className="space-y-1">
                      <Progress value={robot.efficiency} className="h-2" />
                      <span className={`text-sm font-mono ${getPerformanceColor(robot.efficiency, 'efficiency')}`}>
                        {robot.efficiency.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* Tasks Completed */}
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Tasks Completed</span>
                    <div className="text-lg font-bold">{robot.tasksCompleted}</div>
                  </div>

                  {/* Response Time */}
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Avg Response Time</span>
                    <div className="text-lg font-mono">{robot.avgResponseTime.toFixed(0)}ms</div>
                  </div>

                  {/* Error Rate */}
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Error Rate</span>
                    <div className={`text-lg font-mono ${getPerformanceColor(robot.errorRate, 'errorRate')}`}>
                      {robot.errorRate.toFixed(2)}%
                    </div>
                  </div>

                  {/* Throughput */}
                  <div className="space-y-2">
                    <span className="text-sm font-medium">Throughput</span>
                    <div className="text-lg font-mono">{robot.throughput.toFixed(1)} ops/min</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}