'use client'

import { ReactNode } from "react";
import { RobotSidebar } from "./RobotSidebar";
import { TopNavbar } from "./TopNavbar";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <RobotSidebar />
      <TopNavbar />
      <main className="ml-16 lg:ml-64 pt-16 min-h-screen">
        <div className="p-3 sm:p-6">
          {children}
        </div>
      </main>
    </div>
  );
}