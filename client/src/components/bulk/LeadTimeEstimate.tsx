import { Card } from "@/components/ui/card";
import { Clock, MapPin } from "lucide-react";

interface LeadTimeEstimateProps {
  quantity: number;
  farmLocation: string | undefined;
}

export function LeadTimeEstimate({ quantity, farmLocation }: LeadTimeEstimateProps) {
  // Calculate estimated lead time based on quantity
  const harvestDays = quantity >= 1000 ? 3 : 2;
  const processingDays = 1;
  const shippingDays = farmLocation?.includes("Delhi") ? 2 : farmLocation?.includes("Kerala") ? 5 : 3;
  const totalDays = harvestDays + processingDays + shippingDays;

  return (
    <Card className="bg-white border-slate-200 p-6 shadow-sm">
      <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-neutral-900">
        <Clock className="h-5 w-5 text-emerald-600" />
        Lead Time Estimate
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-emerald-50 rounded-lg border border-emerald-200">
          <span className="text-sm font-medium text-neutral-700">Total Lead Time</span>
          <span className="text-lg font-bold text-emerald-600">
            {totalDays}-{totalDays + 2} days
          </span>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between py-2 border-b border-neutral-100">
            <span className="text-neutral-600">Harvest & QC</span>
            <span className="text-neutral-900 font-semibold">{harvestDays} days</span>
          </div>
          <div className="flex justify-between py-2 border-b border-neutral-100">
            <span className="text-neutral-600">Processing</span>
            <span className="text-neutral-900 font-semibold">{processingDays} day</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-neutral-600">Logistics</span>
            <span className="text-neutral-900 font-semibold">{shippingDays} days</span>
          </div>
        </div>
        {farmLocation && (
          <div className="pt-3 border-t border-neutral-200 flex items-center gap-2 text-xs text-neutral-600">
            <MapPin className="h-3 w-3" />
            <span>Shipping from {farmLocation}</span>
          </div>
        )}
      </div>
    </Card>
  );
}
