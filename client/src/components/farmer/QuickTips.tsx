import { Card } from "@/components/design-system";
import { Lightbulb, TrendingUp, Package, Users } from "lucide-react";

const tips = [
  {
    icon: Lightbulb,
    title: "Optimize Pricing",
    description: "Your tomatoes are 15% below market average. Consider adjusting prices.",
    actionable: true,
  },
  {
    icon: TrendingUp,
    title: "High Demand Alert",
    description: "Onions are trending up 25% this week. List more inventory.",
    actionable: true,
  },
  {
    icon: Package,
    title: "Quality Score",
    description: "Maintain your excellent 4.8/5 rating by ensuring timely deliveries.",
    actionable: false,
  },
  {
    icon: Users,
    title: "Customer Feedback",
    description: "95% positive reviews! Keep up the great work.",
    actionable: false,
  },
];

export function QuickTips() {
  return (
    <Card padding="lg" className="bg-gradient-to-br from-blue-50 to-emerald-50 border-blue-100">
      <div className="flex items-center gap-2 mb-4">
        <Lightbulb className="w-5 h-5 text-blue-600" />
        <h3 className="text-lg font-bold text-slate-900">Quick Tips</h3>
      </div>
      
      <div className="space-y-3">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          return (
            <div
              key={index}
              className="p-4 rounded-lg bg-white border border-slate-200 hover:border-emerald-300 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900 mb-1">
                    {tip.title}
                  </p>
                  <p className="text-xs text-slate-600">
                    {tip.description}
                  </p>
                  {tip.actionable && (
                    <button className="text-xs text-emerald-600 font-semibold mt-2 hover:underline">
                      Take action →
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
