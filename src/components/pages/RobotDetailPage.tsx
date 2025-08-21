'use client'

import { useState } from "react";
import Link from "next/link";
import { Layout3D } from "@/components/Layout3D";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Bot, 
  ArrowLeft,
  Battery,
  Activity,
  Thermometer,
  Wifi,
  Calendar,
  ListTodo,
  MapPin
} from "lucide-react";
import { mockRobots, mockRobotTasks, mockMaintenanceDates } from "@/data/mockData";

interface RobotDetailPageProps {
  robotId: string;
}

export function RobotDetailPage({ robotId }: RobotDetailPageProps) {
  const robot = mockRobots.find(r => r.id === robotId);
  const tasks = mockRobotTasks[robotId as keyof typeof mockRobotTasks] || [];
  const lastMaintenance = mockMaintenanceDates[robotId as keyof typeof mockMaintenanceDates];

  if (!robot) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Robot not found.</p>
          <Link href="/robots">
            <Button>Back to Robots</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "online": return "bg-status-online";
      case "warning": return "bg-status-warning";
      case "error": return "bg-status-error";
      case "offline": return "bg-status-offline";
      default: return "bg-status-offline";
    }
  };

  const robot3DPosition = {
    id: robot.id,
    name: robot.name,
    type: robot.type,
    status: robot.status,
    x: robot.location.x,
    y: robot.location.y,
    rotation: robot.type === "AGV" ? 45 : undefined,
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <div className="w-full lg:w-80 bg-card border-r border-border p-4 sm:p-6 space-y-4 sm:space-y-6">
          <div className="flex items-center space-x-4">
            <Link href="/robots">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
          </div>

          {/* Robot Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <Bot className="h-5 w-5 text-primary" />
                <span>Robot Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-bold text-lg text-foreground">{robot.name}</h3>
                <p className="text-sm text-muted-foreground">{robot.id}</p>
                <Badge className={`${getStatusColor(robot.status)} text-white text-xs mt-2`}>
                  {robot.status === "online" ? "Active" : robot.status === "offline" ? "Inactive" : robot.status}
                </Badge>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="flex items-center space-x-1">
                      <Battery className="h-4 w-4" />
                      <span>Battery Level</span>
                    </span>
                    <span className="font-medium">{robot.battery}%</span>
                  </div>
                  <Progress value={robot.battery} className="h-2" />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center space-x-1">
                    <Activity className="h-4 w-4" />
                    <span>CPU Usage</span>
                  </span>
                  <span className="font-medium">{robot.cpu}%</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center space-x-1">
                    <Thermometer className="h-4 w-4" />
                    <span>Temperature</span>
                  </span>
                  <span className="font-medium">{robot.temperature}°C</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center space-x-1">
                    <Wifi className="h-4 w-4" />
                    <span>Signal</span>
                  </span>
                  <span className="font-medium">{robot.signal}%</span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center space-x-1">
                    <MapPin className="h-4 w-4" />
                    <span>Position</span>
                  </span>
                  <span className="font-medium">
                    ({robot.location.x.toFixed(1)}, {robot.location.y.toFixed(1)})
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Maintenance Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-primary" />
                <span>Maintenance</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm">
                <span className="text-muted-foreground">Last Maintenance:</span>
                <p className="font-medium">{lastMaintenance}</p>
              </div>
            </CardContent>
          </Card>

          {/* Assigned Tasks */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center space-x-2">
                <ListTodo className="h-5 w-5 text-primary" />
                <span>Assigned Tasks</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {tasks.map((task, index) => (
                  <div key={index} className="text-sm p-2 bg-muted/50 rounded">
                    {task}
                  </div>
                ))}
                {tasks.length === 0 && (
                  <p className="text-sm text-muted-foreground">No tasks assigned</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Errors */}
          {robot.errors && robot.errors.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="h-5 w-5 text-status-error" />
                  <span>Active Errors</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {robot.errors.map((error, index) => (
                    <div key={index} className="text-sm p-2 bg-status-error/10 border border-status-error/20 rounded text-status-error">
                      {error}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Main Content - 3D Layout */}
        <div className="flex-1 p-4 sm:p-6">
          <div className="mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{robot.name} - Live Position</h1>
            <p className="text-muted-foreground text-sm sm:text-base">3D Factory Layout View</p>
          </div>
          
          <Layout3D robots={[robot3DPosition]} className="h-[400px] sm:h-[500px] lg:h-[calc(100vh-200px)]" />
        </div>
      </div>
    </div>
  );
}