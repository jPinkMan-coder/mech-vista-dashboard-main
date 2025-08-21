'use client'

import { useState, useRef, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Terminal, 
  Power,
  Wifi,
  WifiOff,
  Settings,
  Trash2,
  Copy,
  Download,
  Upload
} from "lucide-react";
import { mockRobots } from "@/data/mockData";

// Mock terminal sessions
const mockSessions = [
  {
    id: "session-1",
    robotId: "AGV-001",
    robotName: "Transport Unit Alpha",
    status: "connected",
    lastActivity: "2024-01-15 14:30:22",
    uptime: "2h 15m"
  },
  {
    id: "session-2", 
    robotId: "ARM-002",
    robotName: "Assembly Arm Gamma",
    status: "disconnected",
    lastActivity: "2024-01-15 13:45:10",
    uptime: "0m"
  }
];

// Mock command history
const mockCommandHistory = [
  "ls -la /opt/robot/",
  "systemctl status robot-controller",
  "tail -f /var/log/robot.log",
  "ps aux | grep robot",
  "df -h",
  "free -m",
  "uptime",
  "cat /proc/cpuinfo",
];

export function SSHPage() {
  const [selectedRobot, setSelectedRobot] = useState<string>("");
  const [isConnected, setIsConnected] = useState(false);
  const [command, setCommand] = useState("");
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    "RobotOS Terminal v2.1.0",
    "Type 'help' for available commands",
    ""
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>(mockCommandHistory);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal to bottom
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalOutput]);

  const handleConnect = () => {
    if (!selectedRobot) return;
    
    setIsConnected(true);
    const robot = mockRobots.find(r => r.id === selectedRobot);
    setTerminalOutput(prev => [
      ...prev,
      `Connecting to ${robot?.name} (${selectedRobot})...`,
      "Connection established successfully",
      `${selectedRobot}:~$ `
    ]);
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setTerminalOutput(prev => [
      ...prev,
      "Connection closed",
      ""
    ]);
  };

  const executeCommand = (cmd: string) => {
    // Add command to history if not already there
    if (!commandHistory.includes(cmd)) {
      setCommandHistory(prev => [cmd, ...prev.slice(0, 19)]); // Keep last 20 commands
    }

    // Simulate command execution
    let output: string[] = [];
    
    switch (cmd.toLowerCase()) {
      case "help":
        output = [
          "Available commands:",
          "  status     - Show robot status",
          "  logs       - Display recent logs", 
          "  restart    - Restart robot services",
          "  calibrate  - Run calibration routine",
          "  shutdown   - Shutdown robot safely",
          "  clear      - Clear terminal",
          "  exit       - Disconnect from robot"
        ];
        break;
      case "status":
        const robot = mockRobots.find(r => r.id === selectedRobot);
        output = [
          "Robot Status:",
          `  Name: ${robot?.name}`,
          `  ID: ${robot?.id}`,
          `  Status: ${robot?.status}`,
          `  Battery: ${robot?.battery}%`,
          `  CPU: ${robot?.cpu}%`,
          `  Temperature: ${robot?.temperature}°C`,
          `  Location: (${robot?.location.x}, ${robot?.location.y})`
        ];
        break;
      case "logs":
        output = [
          "[2024-01-15 14:30:22] INFO: System initialized",
          "[2024-01-15 14:29:15] INFO: Navigation module started",
          "[2024-01-15 14:28:45] WARN: Battery level at 85%",
          "[2024-01-15 14:27:30] INFO: Task completed successfully",
          "[2024-01-15 14:26:12] INFO: Received new task assignment"
        ];
        break;
      case "clear":
        setTerminalOutput([`${selectedRobot}:~$ `]);
        return;
      case "exit":
        handleDisconnect();
        return;
      case "restart":
        output = [
          "Restarting robot services...",
          "Stopping motion controller... OK",
          "Stopping navigation system... OK", 
          "Starting motion controller... OK",
          "Starting navigation system... OK",
          "All services restarted successfully"
        ];
        break;
      case "calibrate":
        output = [
          "Starting calibration routine...",
          "Calibrating sensors... OK",
          "Calibrating actuators... OK",
          "Verifying calibration... OK",
          "Calibration completed successfully"
        ];
        break;
      case "shutdown":
        output = [
          "Initiating safe shutdown...",
          "Stopping all tasks... OK",
          "Parking robot... OK",
          "System shutdown complete"
        ];
        setTimeout(() => handleDisconnect(), 2000);
        break;
      default:
        if (cmd.trim()) {
          output = [`bash: ${cmd}: command not found`];
        }
    }

    setTerminalOutput(prev => [
      ...prev,
      ...output,
      `${selectedRobot}:~$ `
    ]);
  };

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!command.trim() || !isConnected) return;

    setTerminalOutput(prev => [
      ...prev.slice(0, -1), // Remove the prompt
      `${selectedRobot}:~$ ${command}`,
    ]);

    executeCommand(command);
    setCommand("");
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setCommand(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCommand(commandHistory[newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCommand("");
      }
    }
  };

  const clearTerminal = () => {
    if (isConnected) {
      setTerminalOutput([`${selectedRobot}:~$ `]);
    } else {
      setTerminalOutput([
        "RobotOS Terminal v2.1.0",
        "Type 'help' for available commands",
        ""
      ]);
    }
  };

  const copyTerminalContent = () => {
    const content = terminalOutput.join('\n');
    navigator.clipboard.writeText(content);
  };

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground flex items-center space-x-2">
              <Terminal className="h-6 sm:h-8 w-6 sm:w-8 text-primary" />
              <span>SSH Terminal</span>
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base">
              Remote terminal access to robot systems for debugging and maintenance
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-4">
          {/* Connection Panel */}
          <div className="lg:col-span-1 space-y-4">
            {/* Robot Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Connection</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Select Robot</label>
                  <select 
                    className="w-full p-2 border border-border rounded-md bg-background text-foreground"
                    value={selectedRobot}
                    onChange={(e) => setSelectedRobot(e.target.value)}
                    disabled={isConnected}
                  >
                    <option value="">Choose a robot...</option>
                    {mockRobots.map((robot) => (
                      <option key={robot.id} value={robot.id}>
                        {robot.name} ({robot.id})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex space-x-2">
                  {!isConnected ? (
                    <Button 
                      onClick={handleConnect}
                      disabled={!selectedRobot}
                      className="flex-1"
                    >
                      <Wifi className="h-4 w-4 mr-2" />
                      Connect
                    </Button>
                  ) : (
                    <Button 
                      onClick={handleDisconnect}
                      variant="destructive"
                      className="flex-1"
                    >
                      <WifiOff className="h-4 w-4 mr-2" />
                      Disconnect
                    </Button>
                  )}
                </div>

                {isConnected && (
                  <div className="pt-2 border-t border-border">
                    <div className="flex items-center space-x-2 mb-2">
                      <div className="w-2 h-2 bg-status-online rounded-full animate-pulse"></div>
                      <span className="text-sm font-medium">Connected</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Session active for 15m 32s
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Active Sessions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Active Sessions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {mockSessions.map((session) => (
                    <div key={session.id} className="p-2 border border-border rounded text-xs">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{session.robotId}</span>
                        <Badge 
                          variant="outline"
                          className={`text-xs ${
                            session.status === 'connected' 
                              ? 'text-status-online border-status-online' 
                              : 'text-status-offline border-status-offline'
                          }`}
                        >
                          {session.status}
                        </Badge>
                      </div>
                      <div className="text-muted-foreground">
                        Uptime: {session.uptime}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Commands */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Commands</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {["status", "logs", "restart", "calibrate"].map((cmd) => (
                    <Button
                      key={cmd}
                      variant="outline"
                      size="sm"
                      className="w-full justify-start text-xs"
                      disabled={!isConnected}
                      onClick={() => {
                        setCommand(cmd);
                        executeCommand(cmd);
                      }}
                    >
                      {cmd}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Terminal */}
          <div className="lg:col-span-3">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Terminal</CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="ghost" size="sm" onClick={copyTerminalContent}>
                      <Copy className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={clearTerminal}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col p-0">
                {/* Terminal Output */}
                <div 
                  ref={terminalRef}
                  className="flex-1 bg-black text-green-400 font-mono text-sm p-4 overflow-y-auto"
                >
                  {terminalOutput.map((line, index) => (
                    <div key={index} className="whitespace-pre-wrap">
                      {line}
                    </div>
                  ))}
                </div>

                {/* Command Input */}
                {isConnected && (
                  <div className="border-t border-border p-4">
                    <form onSubmit={handleCommandSubmit} className="flex space-x-2">
                      <div className="flex-1 relative">
                        <Input
                          value={command}
                          onChange={(e) => setCommand(e.target.value)}
                          onKeyDown={handleKeyDown}
                          placeholder="Enter command..."
                          className="font-mono bg-black text-green-400 border-gray-600"
                          autoFocus
                        />
                      </div>
                      <Button type="submit" disabled={!command.trim()}>
                        Execute
                      </Button>
                    </form>
                    <div className="text-xs text-muted-foreground mt-2">
                      Use ↑/↓ arrows for command history. Type 'help' for available commands.
                    </div>
                  </div>
                )}

                {!isConnected && (
                  <div className="border-t border-border p-4 text-center text-muted-foreground">
                    Select a robot and connect to start using the terminal
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}