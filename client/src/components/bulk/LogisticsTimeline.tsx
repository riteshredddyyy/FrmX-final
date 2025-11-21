import { Card } from "@/components/ui/card";
import { CheckCircle2, Clock, Package, Truck } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface LogisticsTimelineProps {
  quantity: number;
}

export function LogisticsTimeline({ quantity }: LogisticsTimelineProps) {
  const stages = [
    {
      id: "1",
      label: "Order Confirmation",
      duration: "1 day",
      icon: CheckCircle2,
      color: "text-emerald-400",
      bgColor: "bg-emerald-400/10",
      description: "Order verified and payment confirmed",
    },
    {
      id: "2",
      label: "Harvest & Quality Check",
      duration: quantity >= 1000 ? "3-4 days" : "2-3 days",
      icon: Clock,
      color: "text-blue-400",
      bgColor: "bg-blue-400/10",
      description: "Fresh harvest with ISO 22000 quality certification",
    },
    {
      id: "3",
      label: "Packaging",
      duration: "1 day",
      icon: Package,
      color: "text-purple-400",
      bgColor: "bg-purple-400/10",
      description: "Professional packaging with cold chain management",
    },
    {
      id: "4",
      label: "Logistics & Delivery",
      duration: "2-5 days",
      icon: Truck,
      color: "text-orange-400",
      bgColor: "bg-orange-400/10",
      description: "Real-time tracking with temperature monitoring",
    },
  ];

  return (
    <Card className="bg-white border-slate-200 p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-5 text-neutral-900">Supply Chain Timeline</h3>
      <TooltipProvider>
        <div className="space-y-4">
          {stages.map((stage, index) => {
            const Icon = stage.icon;
            const isLast = index === stages.length - 1;
            return (
              <Tooltip key={stage.id}>
                <TooltipTrigger asChild>
                  <div className="flex items-center gap-3 cursor-help">
                    <div className="relative flex-shrink-0">
                      <div
                        className={`h-12 w-12 rounded-full ${stage.bgColor} flex items-center justify-center ${stage.color} border-2 border-current`}
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      {!isLast && (
                        <div className="absolute left-1/2 top-12 w-0.5 h-8 bg-neutral-300 -ml-px" />
                      )}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-neutral-900 mb-1">{stage.label}</h4>
                      <p className="text-sm text-neutral-600 font-medium">
                        Est. {stage.duration}
                      </p>
                    </div>
                  </div>
                </TooltipTrigger>
                <TooltipContent 
                  side="right" 
                  className="bg-white border-slate-200 text-slate-900 max-w-xs"
                >
                  <p className="text-sm">{stage.description}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </TooltipProvider>
      <div className="mt-5 pt-4 border-t border-neutral-200">
        <p className="text-sm text-neutral-700">
          <span className="font-semibold text-neutral-900">Total Estimated Time:</span>{" "}
          {quantity >= 1000 ? "7-11 days" : "6-10 days"}
        </p>
      </div>
    </Card>
  );
}
