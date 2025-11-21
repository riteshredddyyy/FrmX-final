/**
 * Quality Score Component
 * Display product quality ratings with detailed breakdown
 */

import { Star, TrendingUp, Shield, Award } from 'lucide-react';
import { motion } from 'framer-motion';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export interface QualityMetric {
  name: string;
  score: number; // 0-100
  label: string;
}

export interface QualityScoreProps {
  overallScore: number; // 0-100
  metrics?: QualityMetric[];
  certification?: string;
  grade?: 'A+' | 'A' | 'B+' | 'B' | 'C';
  showBreakdown?: boolean;
  className?: string;
}

const defaultMetrics: QualityMetric[] = [
  { name: 'freshness', score: 95, label: 'Freshness' },
  { name: 'appearance', score: 90, label: 'Appearance' },
  { name: 'taste', score: 92, label: 'Taste' },
  { name: 'nutrition', score: 88, label: 'Nutritional Value' },
  { name: 'safety', score: 100, label: 'Safety Standards' },
];

export function QualityScore({
  overallScore,
  metrics = defaultMetrics,
  certification,
  grade,
  showBreakdown = true,
  className,
}: QualityScoreProps) {
  const getScoreColor = (score: number): string => {
    if (score >= 90) return 'text-green-600 dark:text-green-400';
    if (score >= 75) return 'text-blue-600 dark:text-blue-400';
    if (score >= 60) return 'text-orange-600 dark:text-orange-400';
    return 'text-red-600 dark:text-red-400';
  };

  const getGradeColor = (grade: string): string => {
    if (grade.startsWith('A')) return 'bg-green-500 text-white';
    if (grade.startsWith('B')) return 'bg-blue-500 text-white';
    return 'bg-orange-500 text-white';
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Overall Score */}
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Award className="h-5 w-5 text-primary" />
            <h3 className="text-sm font-semibold">Quality Score</h3>
          </div>

          <div className="flex items-baseline gap-2">
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className={cn('text-4xl font-bold', getScoreColor(overallScore))}
            >
              {overallScore}
            </motion.span>
            <span className="text-lg text-muted-foreground">/100</span>
          </div>
        </div>

        {grade && (
          <Badge className={cn('text-lg px-4 py-2', getGradeColor(grade))}>
            Grade {grade}
          </Badge>
        )}
      </div>

      {/* Visual Rating */}
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              'h-5 w-5',
              star <= Math.round(overallScore / 20)
                ? 'fill-yellow-400 text-yellow-400'
                : 'text-gray-300'
            )}
          />
        ))}
      </div>

      {/* Certification */}
      {certification && (
        <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
          <Shield className="h-4 w-4 text-green-600" />
          <span className="text-sm font-medium text-green-700 dark:text-green-400">
            {certification} Certified
          </span>
        </div>
      )}

      {/* Metrics Breakdown */}
      {showBreakdown && metrics.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-border">
          <div className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
            <TrendingUp className="h-3 w-3" />
            Quality Breakdown
          </div>

          {metrics.map((metric) => (
            <QualityMetricBar key={metric.name} metric={metric} />
          ))}
        </div>
      )}
    </div>
  );
}

interface QualityMetricBarProps {
  metric: QualityMetric;
}

function QualityMetricBar({ metric }: QualityMetricBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-foreground">{metric.label}</span>
        <span className="text-muted-foreground">{metric.score}%</span>
      </div>
      <Progress value={metric.score} className="h-2" />
    </motion.div>
  );
}

/**
 * Procurement Notes Component
 * Show sourcing information and farmer details
 */
export interface ProcurementNotesProps {
  farmerName: string;
  farmLocation: string;
  harvestDate: string;
  batchNumber?: string;
  farmingMethod?: 'organic' | 'conventional' | 'sustainable';
  notes?: string;
  className?: string;
}

export function ProcurementNotes({
  farmerName,
  farmLocation,
  harvestDate,
  batchNumber,
  farmingMethod,
  notes,
  className,
}: ProcurementNotesProps) {
  const methodColors = {
    organic: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    conventional: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    sustainable: 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  };

  return (
    <div className={cn('space-y-3 p-4 bg-accent/30 rounded-lg', className)}>
      <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">
        <Leaf className="h-4 w-4 text-green-600" />
        Source Information
      </h3>

      <div className="space-y-2 text-sm">
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="text-xs text-muted-foreground">Farmer</div>
            <div className="font-medium">{farmerName}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Location</div>
            <div className="font-medium">{farmLocation}</div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Harvested</div>
            <div className="font-medium">
              {new Date(harvestDate).toLocaleDateString()}
            </div>
          </div>
          {batchNumber && (
            <div>
              <div className="text-xs text-muted-foreground">Batch #</div>
              <div className="font-mono text-xs">{batchNumber}</div>
            </div>
          )}
        </div>

        {farmingMethod && (
          <div className="pt-2">
            <Badge
              className={cn('text-xs', methodColors[farmingMethod])}
              variant="secondary"
            >
              {farmingMethod.charAt(0).toUpperCase() + farmingMethod.slice(1)} Farming
            </Badge>
          </div>
        )}

        {notes && (
          <div className="pt-2 text-xs text-muted-foreground italic">
            "{notes}"
          </div>
        )}
      </div>
    </div>
  );
}

// Re-export Leaf from lucide-react
import { Leaf } from 'lucide-react';
