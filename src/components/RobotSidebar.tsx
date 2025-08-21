'use client'

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  BarChart3,
  AlertTriangle,
  History,
  Package,
  Terminal,
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Database,
  Users,
  Layout,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { getAllRobots } from "@/lib/api";

interface Robot {
  id: string;
  name: string;
}

const menuItems = [
  { title: "Dashboard", url: "/", icon: Layout },
  { title: "Robots", url: "/robots", icon: Bot },
  { title: "Customers", url: "/customers", icon: Users },
  { title: "Live Vitals", url: "/vitals", icon: Activity },
  // { title: "Error Logs", url: "/logs", icon: AlertTriangle },
  { title: "Performance", url: "/performance", icon: BarChart3 },
  { title: "Logs History", url: "/history", icon: History },
  { title: "Repository", url: "/repository", icon: Database },
  { title: "BOM Details", url: "/bom", icon: Package },
  { title: "Batch Details", url: "/batches", icon: Settings },
  { title: "SSH Terminal", url: "/ssh", icon: Terminal },
];

export function RobotSidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [robots, setRobots] = useState<Robot[]>([]);
  const pathname = usePathname();

  useEffect(() => {
    async function fetchRobots() {
      const fetchedRobots = await getAllRobots();
      setRobots(fetchedRobots);
    }
    fetchRobots();
  }, []);

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    if (path === "/robots") return pathname.startsWith("/robots");
    return pathname.startsWith(path);
  };

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r border-border bg-card transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-border px-4">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <Bot className="h-6 w-6 text-primary" />
            <span className="font-bold text-foreground hidden sm:block">RobotOS</span>
          </div>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="p-2"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-2">
        {menuItems.map((item) => (
          <Link
            key={item.url}
            href={item.url}
            className={cn(
              "flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive(item.url)
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
            title={collapsed ? item.title : ""}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span className="hidden sm:block">{item.title}</span>}
          </Link>
        ))}
        {robots.length > 0 && (
          <div className="pt-4 border-t border-border mt-4">
            {!collapsed && <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-2">Robots</h3>}
            {robots.map((robot) => (
              <Link
                key={robot.id}
                href={`/robots/${robot.id}`}
                className={cn(
                  "flex items-center space-x-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                  isActive(`/robots/${robot.id}`)
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
                title={collapsed ? robot.name : ""}
              >
                <Bot className="h-5 w-5 flex-shrink-0" />
                {!collapsed && <span className="hidden sm:block">{robot.name}</span>}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="border-t border-border p-4">
          <div className="text-xs text-muted-foreground">
            Robot Management System v2.1.0
          </div>
        </div>
      )}
    </aside>
  );
}