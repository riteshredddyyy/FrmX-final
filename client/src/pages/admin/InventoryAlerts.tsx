import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, TrendingUp, Clock, Package } from "lucide-react";

export default function InventoryAlerts() {
  const alerts = [
    {
      id: "1",
      type: "Low Stock",
      product: "Potato Grade A",
      message: "Only 12 kg remaining. Restock needed urgently.",
      severity: "high",
      icon: AlertCircle,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      id: "2",
      type: "High Demand",
      product: "Tomato Batch A",
      message: "Demand spike detected. Consider increasing price.",
      severity: "medium",
      icon: TrendingUp,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      id: "3",
      type: "Delayed Harvest",
      product: "Carrot Organic",
      message: "Harvest delayed by 2 days. Notify buyers.",
      severity: "medium",
      icon: Clock,
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      id: "4",
      type: "Oversell Risk",
      product: "Onion Premium",
      message: "Committed quantity exceeds available stock.",
      severity: "high",
      icon: Package,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
  ];

  return (
    <div className="p-8 min-h-screen bg-white">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Inventory Alerts</h1>
          <p className="text-slate-600">Monitor stock levels and supply chain issues</p>
        </div>

        {/* Alerts Grid */}
        <div className="space-y-4">
          {alerts.map((alert) => {
            const Icon = alert.icon;
            return (
              <Card key={alert.id} className="p-6 bg-white border border-slate-200/60 rounded-lg shadow-sm hover:shadow-md transition-all" data-testid={`card-alert-${alert.id}`}>
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-lg ${alert.bgColor} flex items-center justify-center flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${alert.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-slate-900" data-testid={`text-alert-type-${alert.id}`}>
                          {alert.type}
                        </h3>
                        <p className="text-sm text-slate-600 mt-0.5" data-testid={`text-alert-product-${alert.id}`}>
                          {alert.product}
                        </p>
                      </div>
                      <Badge
                        className={`${
                          alert.severity === "high" 
                            ? "bg-red-100 text-red-700" 
                            : "bg-amber-100 text-amber-700"
                        } border-0 text-xs font-medium`}
                        data-testid={`badge-severity-${alert.id}`}
                      >
                        {alert.severity === "high" ? "Critical" : "Warning"}
                      </Badge>
                    </div>
                    <p className="text-sm text-slate-700" data-testid={`text-alert-message-${alert.id}`}>
                      {alert.message}
                    </p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
    </div>
  );
}
