'use client'

import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Activity, 
  Battery, 
  Cpu, 
  Thermometer, 
  Wifi,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle
} from "lucide-react";
import { mockRobots } from "@/data/mockData";

export function VitalsPage() {
  const [robots, setRobots] = useState(mockRobots);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRobots(prevRobots => 
        prevRobots.map(robot => ({
          ...robot,
          battery: Math.max(0, Math.min(100, robot.battery + (Math.random() - 0.5) * 3)),
          cpu: Math.max(0, Math.min(100, robot.cpu + (Math.random() - 0.5) * 15)),
          temperature: Math.max(20, Math.min(80, robot.temperature + (Math.random() - 0.5) * 4)),
          signal: Math.max(0, Math.min(100, robot.signal + (Math.random() - 0.5) * 5)),
          lastUpdate: `${Math.floor(Math.random() * 10)} seconds ago`,
        }))
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsRefreshing(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "online": return <CheckCircle className="h-5 w-5 text-status-online" />;
      case "warning": return <AlertTriangle className="h-5 w-5 text-status-warning" />;
      case "error": return <XCircle className="h-5 w-5 text-status-error" />;
      case "offline": return <XCircle className="h-5 w-5 text-status-offline" />;
      default: return <XCircle className="h-5 w-5 text-status-offline" />;
    }
  };

  const getVitalStatus = (value: number, type: string) => {
    switch (type) {
      case 'battery':
        if (value > 50) return 'good';
        if (value > 20) return 'warning';
        return 'critical';
      case 'cpu':
        if (value < 70) return 'good';
        if (value < 90) return 'warning';
        return 'critical';
      case 'temperature':
        if (value < 50) return 'good';
        if (value < 65) return 'warning';
        return 'critical';
      case 'signal':
        if (value > 80) return 'good';
        if (value > 50) return 'warning';
        return 'critical';
      default:
        return 'good';
    }
  };

  const getVitalColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-status-online';
      case 'warning': return 'text-status-warning';
      case 'critical': return 'text-status-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <Activity className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>Live Vitals</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Real-time monitoring of robot health and performance metrics
            </p>
          </div>
          <Button onClick={handleRefresh} disabled={isRefreshing} className="w-full sm:w-auto">
            <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>

        {/* Vitals Grid */}
        <div className="grid gap-4 sm:gap-6">
          {robots.map((robot) => (
            <Card key={robot.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="flex items-center space-x-2">
                    {getStatusIcon(robot.status)}
                    <span className="text-base sm:text-lg">{robot.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {robot.id}
                    </Badge>
                  </CardTitle>
                  <div className="flex items-center space-x-2 text-xs sm:text-sm text-muted-foreground">
                    <span>Last update: {robot.lastUpdate}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent>
                <div className="grid gap-4 sm:gap-6 grid-cols-2 lg:grid-cols-4">
                  {/* Battery */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Battery className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Battery</span>
                    </div>
                    <div className="space-y-1">
                      <Progress value={robot.battery} className="h-2" />
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-mono ${getVitalColor(getVitalStatus(robot.battery, 'battery'))}`}>
                          {robot.battery.toFixed(1)}%
                        </span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getVitalColor(getVitalStatus(robot.battery, 'battery'))}`}
                        >
                          {getVitalStatus(robot.battery, 'battery')}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* CPU */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Cpu className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">CPU</span>
                    </div>
                    <div className="space-y-1">
                      <Progress value={robot.cpu} className="h-2" />
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-mono ${getVitalColor(getVitalStatus(robot.cpu, 'cpu'))}`}>
                          {robot.cpu.toFixed(1)}%
                        </span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getVitalColor(getVitalStatus(robot.cpu, 'cpu'))}`}
                        >
                          {getVitalStatus(robot.cpu, 'cpu')}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Temperature */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Temperature</span>
                    </div>
                    <div className="space-y-1">
                      <Progress value={(robot.temperature / 80) * 100} className="h-2" />
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-mono ${getVitalColor(getVitalStatus(robot.temperature, 'temperature'))}`}>
                          {robot.temperature.toFixed(1)}°C
                        </span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getVitalColor(getVitalStatus(robot.temperature, 'temperature'))}`}
                        >
                          {getVitalStatus(robot.temperature, 'temperature')}
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Signal */}
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Wifi className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">Signal</span>
                    </div>
                    <div className="space-y-1">
                      <Progress value={robot.signal} className="h-2" />
                      <div className="flex justify-between items-center">
                        <span className={`text-sm font-mono ${getVitalColor(getVitalStatus(robot.signal, 'signal'))}`}>
                          {robot.signal.toFixed(1)}%
                        </span>
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${getVitalColor(getVitalStatus(robot.signal, 'signal'))}`}
                        >
                          {getVitalStatus(robot.signal, 'signal')}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Errors */}
                {robot.errors && robot.errors.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-status-error" />
                      <span className="text-sm font-medium text-status-error">
                        Active Errors ({robot.errors.length})
                      </span>
                    </div>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {robot.errors.map((error, index) => (
                        <div key={index} className="text-xs p-2 bg-status-error/10 border border-status-error/20 rounded text-status-error">
                          {error}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}