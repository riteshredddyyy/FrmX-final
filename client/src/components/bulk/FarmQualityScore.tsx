import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp } from "lucide-react";
import type { Farm } from "@shared/schema";

interface FarmQualityScoreProps {
  farm: Farm;
}

export function FarmQualityScore({ farm }: FarmQualityScoreProps) {
  const rating = parseFloat(farm.rating);
  const score = Math.round(rating * 20); // Convert 5-star to 100-point scale

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-emerald-500";
    if (score >= 75) return "text-blue-500";
    if (score >= 60) return "text-yellow-500";
    return "text-orange-500";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return "Excellent";
    if (score >= 75) return "Good";
    if (score >= 60) return "Fair";
    return "Average";
  };

  return (
    <Card className="bg-neutral-900 border-neutral-800 p-6">
      <h3 className="font-semibold mb-4">Farm Quality Score</h3>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`text-4xl font-bold ${getScoreColor(score)}`}>
            {score}
          </div>
          <div className="text-sm text-neutral-500">/ 100</div>
        </div>
        <Badge className="bg-emerald-500/20 text-emerald-400 border-emerald-500/30">
          {getScoreBadge(score)}
        </Badge>
      </div>
      <div className="space-y-3 text-sm">
        <div className="flex items-center justify-between">
          <span className="text-neutral-500">Customer Rating</span>
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold">{rating.toFixed(1)}</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-neutral-500">Reliability</span>
          <span className="font-semibold text-emerald-400">98%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-neutral-500">On-time Delivery</span>
          <span className="font-semibold text-emerald-400">96%</span>
        </div>
      </div>
    </Card>
  );
}
