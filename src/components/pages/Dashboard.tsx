'use client'

import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { RobotStatusCard } from "@/components/RobotStatusCard";
import { Layout3D } from "@/components/Layout3D";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Bot, 
  AlertTriangle, 
  TrendingUp, 
  Activity, 
  Battery,
  Cpu,
  RefreshCw,
  Eye
} from "lucide-react";
import { mockRobots, mockSystemStats, mockRecentLogs, mockCustomers } from "@/data/mockData";

export function Dashboard() {
  const [robots, setRobots] = useState(mockRobots);
  const [stats, setStats] = useState(mockSystemStats);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRobots(prevRobots => 
        prevRobots.map(robot => ({
          ...robot,
          battery: Math.max(0, robot.battery + (Math.random() - 0.5) * 2),
          cpu: Math.max(0, Math.min(100, robot.cpu + (Math.random() - 0.5) * 10)),
          temperature: Math.max(20, robot.temperature + (Math.random() - 0.5) * 3),
          lastUpdate: `${Math.floor(Math.random() * 10)} seconds ago`,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const activeRobots = robots.filter(r => r.status === "online").length;
  const inactiveRobots = robots.filter(r => r.status !== "online").length;

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              System overview and key metrics
            </p>
          </div>
          <Button onClick={handleRefresh} disabled={isRefreshing} className="w-full sm:w-auto">
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Summary Cards */}
        <div className="grid gap-3 sm:gap-4 grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Customers</CardTitle>
              <Bot className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{mockCustomers.length}</div>
              <p className="text-xs text-muted-foreground">
                Active customer accounts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Total Robots</CardTitle>
              <Bot className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold">{stats.totalRobots}</div>
              <p className="text-xs text-muted-foreground">
                Fleet-wide robot count
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Active Robots</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-online">{activeRobots}</div>
              <p className="text-xs text-muted-foreground">
                Currently operational
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Inactive Robots</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold text-status-error">{inactiveRobots}</div>
              <p className="text-xs text-muted-foreground">
                Offline or maintenance
              </p>
            </CardContent>
          </Card>
        </div>

        {/* System Stats */}
        <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Battery className="h-5 w-5 text-primary" />
                <span className="text-sm sm:text-base">Fleet Performance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Average Battery Level</span>
                    <span>{stats.avgBattery}%</span>
                  </div>
                  <Progress value={stats.avgBattery} className="mt-2 h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm">
                    <span>Average CPU Load</span>
                    <span>{stats.avgCpu}%</span>
                  </div>
                  <Progress value={stats.avgCpu} className="mt-2 h-2" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <AlertTriangle className="h-5 w-5 text-primary" />
                <span className="text-sm sm:text-base">Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockRecentLogs.slice(0, 4).map((log) => (
                  <div key={log.id} className="flex items-start space-x-3 text-sm">
                    <Badge 
                      variant="outline"
                      className={`mt-0.5 text-xs ${
                        log.level === 'ERROR' ? 'border-status-error text-status-error' :
                        log.level === 'WARNING' ? 'border-status-warning text-status-warning' :
                        'border-status-online text-status-online'
                      }`}
                    >
                      {log.level}
                    </Badge>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{log.robot}</p>
                      <p className="text-muted-foreground text-xs truncate">
                        {log.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}