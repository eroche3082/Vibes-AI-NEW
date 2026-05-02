import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "wouter";
import { 
  ArrowLeft, 
  CreditCard, 
  Calendar,
  Download,
  Receipt,
  Check,
  Clock,
  AlertCircle,
  Search,
  Filter,
  ExternalLink
} from "lucide-react";

export default function ShopCheckoutPage() {
  const paymentHistory = [
    {
      id: "PAY-001",
      date: "2024-07-20",
      description: "Tomorrowland 2024 - VIP Weekend Pass",
      amount: "$899.00",
      status: "completed",
      method: "Visa ****1234",
      invoice: "INV-2024-001"
    },
    {
      id: "PAY-002", 
      date: "2024-06-30",
      description: "Ultra Miami 2025 - Early Bird Ticket",
      amount: "$299.00",
      status: "completed",
      method: "PayPal",
      invoice: "INV-2024-002"
    },
    {
      id: "PAY-003",
      date: "2024-06-15",
      description: "VIBES AI Premium Subscription",
      amount: "$29.99",
      status: "completed",
      method: "Visa ****1234",
      invoice: "INV-2024-003"
    },
    {
      id: "PAY-004",
      date: "2024-05-28",
      description: "Electric Forest 2024 - GA Pass + Camping",
      amount: "$425.00",
      status: "pending",
      method: "Bank Transfer",
      invoice: "INV-2024-004"
    },
    {
      id: "PAY-005",
      date: "2024-05-10",
      description: "Burning Man 2024 Ticket",
      amount: "$575.00",
      status: "refunded",
      method: "Visa ****5678",
      invoice: "INV-2024-005"
    }
  ];

  const subscriptions = [
    {
      id: "SUB-001",
      name: "VIBES AI Premium",
      price: "$29.99/month",
      status: "active",
      nextBilling: "2024-08-20",
      features: ["Unlimited AI Recommendations", "Premium Festival Access", "VIP Support"]
    },
    {
      id: "SUB-002",
      name: "Festival Pass Premium",
      price: "$99.99/year", 
      status: "active",
      nextBilling: "2025-06-15",
      features: ["Global Festival Access", "Priority Booking", "Exclusive Content"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-green-600 bg-green-50";
      case "pending": return "text-yellow-600 bg-yellow-50";
      case "refunded": return "text-red-600 bg-red-50";
      case "active": return "text-green-600 bg-green-50";
      default: return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed": return <Check className="w-3 h-3" />;
      case "pending": return <Clock className="w-3 h-3" />;
      case "refunded": return <AlertCircle className="w-3 h-3" />;
      default: return <Clock className="w-3 h-3" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link to="/profile">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Profile
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Payment History & Billing</h1>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">$2,257.98</div>
              <p className="text-xs text-muted-foreground">This year</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">15</div>
              <p className="text-xs text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2</div>
              <p className="text-xs text-muted-foreground">$129.98/month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Aug 20</div>
              <p className="text-xs text-muted-foreground">$29.99</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="history" className="w-full">
          <TabsList>
            <TabsTrigger value="history">
              <Receipt className="w-4 h-4 mr-2" />
              Payment History
            </TabsTrigger>
            <TabsTrigger value="subscriptions">
              <Calendar className="w-4 h-4 mr-2" />
              Subscriptions
            </TabsTrigger>
            <TabsTrigger value="methods">
              <CreditCard className="w-4 h-4 mr-2" />
              Payment Methods
            </TabsTrigger>
          </TabsList>

          {/* Payment History */}
          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Transaction History</CardTitle>
                    <CardDescription>View all your payments and purchases</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                  <Input placeholder="Search transactions..." className="pl-9" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium">{payment.description}</h4>
                          <Badge variant="outline" className={`${getStatusColor(payment.status)} border-0`}>
                            {getStatusIcon(payment.status)}
                            <span className="ml-1 capitalize">{payment.status}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <span>{payment.date}</span>
                          <span>•</span>
                          <span>{payment.method}</span>
                          <span>•</span>
                          <span>{payment.invoice}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-lg">{payment.amount}</div>
                        <div className="flex gap-2 mt-2">
                          <Button variant="outline" size="sm">
                            <Download className="w-3 h-3 mr-1" />
                            Receipt
                          </Button>
                          {payment.status === "pending" && (
                            <Button size="sm">
                              View
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Subscriptions */}
          <TabsContent value="subscriptions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Active Subscriptions</CardTitle>
                <CardDescription>Manage your recurring payments and subscriptions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {subscriptions.map((subscription) => (
                    <div key={subscription.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{subscription.name}</h3>
                            <Badge variant="outline" className={getStatusColor(subscription.status)}>
                              <Check className="w-3 h-3 mr-1" />
                              Active
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-3">
                            Next billing: {subscription.nextBilling}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {subscription.features.map((feature) => (
                              <Badge key={feature} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg mb-2">{subscription.price}</div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              Manage
                            </Button>
                            <Button variant="outline" size="sm">
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Payment Methods */}
          <TabsContent value="methods" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Manage your saved payment methods</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <CreditCard className="w-8 h-8 text-muted-foreground" />
                    <div className="flex-1">
                      <h4 className="font-medium">Visa ending in 1234</h4>
                      <p className="text-sm text-muted-foreground">Expires 12/2026</p>
                    </div>
                    <Badge variant="secondary">Primary</Badge>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                  
                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="w-8 h-8 bg-blue-500 rounded flex items-center justify-center text-white font-bold text-sm">
                      PP
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">PayPal</h4>
                      <p className="text-sm text-muted-foreground">user@example.com</p>
                    </div>
                    <Button variant="outline" size="sm">Edit</Button>
                  </div>
                  
                  <Button variant="outline" className="w-full">
                    <CreditCard className="w-4 h-4 mr-2" />
                    Add New Payment Method
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}