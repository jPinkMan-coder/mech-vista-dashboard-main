import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, MapPin, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Robot3DPosition {
  id: string;
  name: string;
  type: "AGV" | "Robotic Arm";
  status: "online" | "warning" | "error" | "offline";
  x: number;
  y: number;
  rotation?: number;
}

interface Layout3DProps {
  robots: Robot3DPosition[];
  className?: string;
}

const statusColors = {
  online: "bg-status-online",
  warning: "bg-status-warning",
  error: "bg-status-error", 
  offline: "bg-status-offline",
};

export function Layout3D({ robots, className = "" }: Layout3DProps) {
  // Layout dimensions (representing a 20m x 15m factory floor)
  const layoutWidth = 400;
  const layoutHeight = 300;
  
  // Convert real coordinates to layout pixels
  const coordToPixel = (coord: number, max: number, layoutSize: number) => {
    return (coord / max) * layoutSize;
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-primary" />
            <span>Factory Layout - Real-time Positions</span>
          </CardTitle>
          <Button variant="outline" size="sm">
            <Maximize2 className="h-4 w-4 mr-2" />
            Fullscreen
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <div 
          className="relative bg-muted/20 border border-border rounded-lg overflow-hidden"
          style={{ width: layoutWidth, height: layoutHeight }}
        >
          {/* Grid lines */}
          <svg 
            className="absolute inset-0 pointer-events-none opacity-30"
            width={layoutWidth} 
            height={layoutHeight}
          >
            {/* Vertical grid lines */}
            {Array.from({ length: 21 }, (_, i) => (
              <line
                key={`v-${i}`}
                x1={i * (layoutWidth / 20)}
                y1={0}
                x2={i * (layoutWidth / 20)}
                y2={layoutHeight}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
            {/* Horizontal grid lines */}
            {Array.from({ length: 16 }, (_, i) => (
              <line
                key={`h-${i}`}
                x1={0}
                y1={i * (layoutHeight / 15)}
                x2={layoutWidth}
                y2={i * (layoutHeight / 15)}
                stroke="currentColor"
                strokeWidth="0.5"
              />
            ))}
          </svg>

          {/* Static elements */}
          <div className="absolute inset-0">
            {/* Conveyor belts */}
            <div 
              className="absolute bg-border/40 rounded"
              style={{
                left: coordToPixel(2, 20, layoutWidth),
                top: coordToPixel(5, 15, layoutHeight),
                width: coordToPixel(8, 20, layoutWidth),
                height: coordToPixel(1, 15, layoutHeight),
              }}
            />
            <div 
              className="absolute bg-border/40 rounded"
              style={{
                left: coordToPixel(12, 20, layoutWidth),
                top: coordToPixel(8, 15, layoutHeight),
                width: coordToPixel(6, 20, layoutWidth),
                height: coordToPixel(1, 15, layoutHeight),
              }}
            />

            {/* Workstations */}
            <div 
              className="absolute bg-secondary/60 rounded border border-border"
              style={{
                left: coordToPixel(15, 20, layoutWidth),
                top: coordToPixel(2, 15, layoutHeight),
                width: coordToPixel(3, 20, layoutWidth),
                height: coordToPixel(2, 15, layoutHeight),
              }}
            />
            <div 
              className="absolute bg-secondary/60 rounded border border-border"
              style={{
                left: coordToPixel(15, 20, layoutWidth),
                top: coordToPixel(11, 15, layoutHeight),
                width: coordToPixel(3, 20, layoutWidth),
                height: coordToPixel(2, 15, layoutHeight),
              }}
            />

            {/* Storage area */}
            <div 
              className="absolute bg-muted/40 rounded border border-dashed border-border"
              style={{
                left: coordToPixel(1, 20, layoutWidth),
                top: coordToPixel(1, 15, layoutHeight),
                width: coordToPixel(3, 20, layoutWidth),
                height: coordToPixel(3, 15, layoutHeight),
              }}
            />
          </div>

          {/* Robots */}
          {robots.map((robot) => (
            <div
              key={robot.id}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
              style={{
                left: coordToPixel(robot.x, 20, layoutWidth),
                top: coordToPixel(robot.y, 15, layoutHeight),
                transform: robot.rotation ? `translate(-50%, -50%) rotate(${robot.rotation}deg)` : 'translate(-50%, -50%)',
              }}
            >
              {/* Robot indicator */}
              <div className={`w-6 h-6 rounded-full border-2 border-white ${statusColors[robot.status]} flex items-center justify-center shadow-lg transition-transform group-hover:scale-110`}>
                <Bot className="h-3 w-3 text-white" />
              </div>
              
              {/* Tooltip */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-popover border border-border rounded px-2 py-1 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                {robot.name}
                <div className="text-xs text-muted-foreground">
                  ({robot.x.toFixed(1)}, {robot.y.toFixed(1)})
                </div>
              </div>

              {/* Movement trail (for AGVs) */}
              {robot.type === "AGV" && (
                <div className="absolute inset-0 opacity-30">
                  <div className={`w-1 h-1 rounded-full ${statusColors[robot.status]} animate-pulse`} />
                </div>
              )}
            </div>
          ))}

          {/* Legend */}
          <div className="absolute bottom-2 left-2 bg-popover/90 rounded border border-border p-2 text-xs">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-status-online" />
                <span>Online</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-status-warning" />
                <span>Warning</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-status-error" />
                <span>Error</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-status-offline" />
                <span>Offline</span>
              </div>
            </div>
          </div>

          {/* Scale indicator */}
          <div className="absolute bottom-2 right-2 bg-popover/90 rounded border border-border p-2 text-xs">
            <div>Scale: 1m = 20px</div>
            <div>Area: 20m × 15m</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}