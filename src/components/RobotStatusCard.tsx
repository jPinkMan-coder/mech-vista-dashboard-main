import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Bot, Battery, Cpu, Thermometer, Wifi, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface RobotStatusCardProps {
  robot: {
    id: string;
    name: string;
    type: "AGV" | "Robotic Arm";
    status: "online" | "warning" | "error" | "offline";
    battery: number;
    cpu: number;
    temperature: number;
    signal: number;
    location: { x: number; y: number; z?: number };
    lastUpdate: string;
    errors?: string[];
  };
}

const statusColors = {
  online: "status-online",
  warning: "status-warning", 
  error: "status-error",
  offline: "status-offline",
};

const statusLabels = {
  online: "Online",
  warning: "Warning",
  error: "Error", 
  offline: "Offline",
};

export function RobotStatusCard({ robot }: RobotStatusCardProps) {
  const statusColor = statusColors[robot.status];
  
  return (
    <Card className="relative overflow-hidden">
      <div className={cn("absolute top-0 left-0 right-0 h-1", `bg-${statusColor}`)} />
      
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center space-x-2">
            <Bot className="h-5 w-5 text-primary" />
            <span>{robot.name}</span>
          </CardTitle>
          <Badge 
            variant="outline" 
            className={cn("border-current", `text-${statusColor}`)}
          >
            {statusLabels[robot.status]}
          </Badge>
        </div>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>ID: {robot.id}</span>
          <span>Type: {robot.type}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Vitals */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Battery className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Battery</span>
            </div>
            <div className="space-y-1">
              <Progress value={robot.battery} className="h-2" />
              <span className="text-xs text-muted-foreground">{robot.battery}%</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Cpu className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">CPU</span>
            </div>
            <div className="space-y-1">
              <Progress value={robot.cpu} className="h-2" />
              <span className="text-xs text-muted-foreground">{robot.cpu}%</span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Temp</span>
            </div>
            <span className="text-sm font-mono">{robot.temperature}°C</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Wifi className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium">Signal</span>
            </div>
            <span className="text-sm font-mono">{robot.signal}%</span>
          </div>
        </div>

        {/* Location */}
        <div className="border-t border-border pt-3">
          <div className="text-sm font-medium mb-1">Position</div>
          <div className="text-xs font-mono text-muted-foreground">
            X: {robot.location.x.toFixed(2)}m, Y: {robot.location.y.toFixed(2)}m
            {robot.location.z && `, Z: ${robot.location.z.toFixed(2)}m`}
          </div>
        </div>

        {/* Errors */}
        {robot.errors && robot.errors.length > 0 && (
          <div className="border-t border-border pt-3">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="h-4 w-4 text-status-error" />
              <span className="text-sm font-medium text-status-error">
                Active Errors ({robot.errors.length})
              </span>
            </div>
            <div className="space-y-1">
              {robot.errors.slice(0, 2).map((error, index) => (
                <div key={index} className="text-xs text-muted-foreground truncate">
                  {error}
                </div>
              ))}
              {robot.errors.length > 2 && (
                <div className="text-xs text-muted-foreground">
                  +{robot.errors.length - 2} more...
                </div>
              )}
            </div>
          </div>
        )}

        {/* Last update */}
        <div className="text-xs text-muted-foreground">
          Last update: {robot.lastUpdate}
        </div>
      </CardContent>
    </Card>
  );
}