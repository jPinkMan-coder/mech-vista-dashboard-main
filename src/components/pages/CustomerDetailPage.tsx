'use client'

import { useState } from "react";
import Link from "next/link";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  Bot,
  ArrowLeft,
  Settings,
  Battery,
  Activity
} from "lucide-react";
import { mockCustomers, mockRobots } from "@/data/mockData";

interface CustomerDetailPageProps {
  customerId: string;
}

export function CustomerDetailPage({ customerId }: CustomerDetailPageProps) {
  const customer = mockCustomers.find(c => c.id === customerId);
  const customerRobots = mockRobots.filter(robot => 
    customer?.robots.includes(robot.id)
  );

  if (!customer) {
    return (
      <Layout>
        <div className="text-center py-8">
          <p className="text-muted-foreground">Customer not found.</p>
          <Link href="/customers">
            <Button className="mt-4">
              Back to Customers
            </Button>
          </Link>
        </div>
      </Layout>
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

  return (
    <Layout>
      <div className="space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <Link href="/customers">
              <Button variant="outline" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{customer.name}</h1>
              <p className="text-muted-foreground text-sm sm:text-base">Customer Details & Robot Management</p>
            </div>
          </div>
          <Button variant="outline">
            <Settings className="h-4 w-4 mr-2" />
            Manage
          </Button>
        </div>

        <div className="grid gap-4 sm:gap-6 lg:grid-cols-3">
          {/* Customer Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-5 w-5 text-primary" />
                <span>Customer Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-medium text-foreground">{customer.name}</h3>
                <Badge className={`${
                  customer.status === 'active' ? 'bg-status-online' :
                  customer.status === 'maintenance' ? 'bg-status-warning' : 
                  'bg-status-error'
                } text-white text-xs mt-1`}>
                  {customer.status}
                </Badge>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="break-all">{customer.email}</span>
                </div>
                
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{customer.phone}</span>
                </div>

                <div className="flex items-start space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                  <span>{customer.address}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Robot List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bot className="h-5 w-5 text-primary" />
                  <span>Assigned Robots ({customerRobots.length})</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  {customerRobots.map((robot) => (
                    <Link key={robot.id} href={`/robot/${robot.id}`}>
                      <Card className="hover:shadow-md transition-shadow cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <h4 className="font-medium text-foreground">{robot.name}</h4>
                              <p className="text-sm text-muted-foreground">{robot.id}</p>
                            </div>
                            <Badge className={`${getStatusColor(robot.status)} text-white text-xs`}>
                              {robot.status}
                            </Badge>
                          </div>

                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center space-x-1">
                                <Battery className="h-3 w-3" />
                                <span>Battery</span>
                              </span>
                              <span className="font-medium">{robot.battery}%</span>
                            </div>

                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center space-x-1">
                                <Activity className="h-3 w-3" />
                                <span>CPU</span>
                              </span>
                              <span className="font-medium">{robot.cpu}%</span>
                            </div>

                            <div className="text-xs text-muted-foreground">
                              Last update: {robot.lastUpdate}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>

                {customerRobots.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">No robots assigned to this customer.</p>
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