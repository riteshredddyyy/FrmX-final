/**
 * Logistics Timeline Component
 * Visual timeline of product journey from farm to delivery
 */

import { CheckCircle2, Circle, Truck, Package, Home, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export interface TimelineEvent {
  id: string;
  status: 'completed' | 'in-progress' | 'pending';
  label: string;
  description?: string;
  timestamp?: string;
  location?: string;
}

export interface LogisticsTimelineProps {
  events: TimelineEvent[];
  className?: string;
}

const defaultEvents: TimelineEvent[] = [
  {
    id: 'harvest',
    status: 'completed',
    label: 'Harvested',
    description: 'Fresh from farm',
    timestamp: '2024-01-15 06:00',
    location: 'Punjab, India',
  },
  {
    id: 'quality-check',
    status: 'completed',
    label: 'Quality Check',
    description: 'Passed all standards',
    timestamp: '2024-01-15 09:00',
    location: 'Sorting Center',
  },
  {
    id: 'packaging',
    status: 'in-progress',
    label: 'Packaging',
    description: 'Being prepared for shipment',
    location: 'Warehouse',
  },
  {
    id: 'in-transit',
    status: 'pending',
    label: 'In Transit',
    description: 'On the way',
  },
  {
    id: 'delivered',
    status: 'pending',
    label: 'Delivered',
    description: 'At your doorstep',
  },
];

const eventIcons: Record<string, React.ElementType> = {
  harvest: Leaf,
  'quality-check': CheckCircle2,
  packaging: Package,
  'in-transit': Truck,
  delivered: Home,
};

export function LogisticsTimeline({
  events = defaultEvents,
  className,
}: LogisticsTimelineProps) {
  return (
    <div className={cn('space-y-4', className)}>
      <h3 className="text-sm font-semibold text-foreground">Supply Chain Journey</h3>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />

        {/* Events */}
        <div className="space-y-6">
          {events.map((event, index) => {
            const Icon = eventIcons[event.id] || Circle;
            const isCompleted = event.status === 'completed';
            const isInProgress = event.status === 'in-progress';
            const isPending = event.status === 'pending';

            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative flex gap-4"
              >
                {/* Icon */}
                <div
                  className={cn(
                    'relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2',
                    isCompleted &&
                      'bg-green-500 border-green-500 text-white',
                    isInProgress &&
                      'bg-primary border-primary text-primary-foreground animate-pulse',
                    isPending && 'bg-background border-border text-muted-foreground'
                  )}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Content */}
                <div className="flex-1 pb-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h4
                        className={cn(
                          'font-medium text-sm',
                          isCompleted && 'text-foreground',
                          isInProgress && 'text-primary',
                          isPending && 'text-muted-foreground'
                        )}
                      >
                        {event.label}
                      </h4>
                      {event.description && (
                        <p className="text-xs text-muted-foreground mt-0.5">
                          {event.description}
                        </p>
                      )}
                      {event.location && (
                        <p className="text-xs text-muted-foreground mt-1">
                          📍 {event.location}
                        </p>
                      )}
                    </div>

                    {event.timestamp && (
                      <div className="text-xs text-muted-foreground whitespace-nowrap">
                        {new Date(event.timestamp).toLocaleString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * Delivery Estimator Component
 * Estimate delivery time with confidence indicator
 */
export interface DeliveryEstimatorProps {
  minDays: number;
  maxDays: number;
  confidence?: 'high' | 'medium' | 'low';
  conditions?: string[];
  className?: string;
}

export function DeliveryEstimator({
  minDays,
  maxDays,
  confidence = 'high',
  conditions = [],
  className,
}: DeliveryEstimatorProps) {
  const confidenceColors = {
    high: 'text-green-600 dark:text-green-400',
    medium: 'text-orange-600 dark:text-orange-400',
    low: 'text-red-600 dark:text-red-400',
  };

  const confidenceBars = {
    high: 3,
    medium: 2,
    low: 1,
  };

  return (
    <div className={cn('space-y-3', className)}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-foreground">
            Estimated Delivery
          </div>
          <div className="text-lg font-bold text-primary">
            {minDays === maxDays
              ? `${minDays} days`
              : `${minDays}-${maxDays} days`}
          </div>
        </div>

        {/* Confidence Indicator */}
        <div className="text-right">
          <div className="text-xs text-muted-foreground mb-1">Confidence</div>
          <div className="flex gap-1">
            {[1, 2, 3].map((bar) => (
              <div
                key={bar}
                className={cn(
                  'w-2 h-4 rounded-full',
                  bar <= confidenceBars[confidence]
                    ? confidenceColors[confidence].replace('text-', 'bg-')
                    : 'bg-border'
                )}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Conditions */}
      {conditions.length > 0 && (
        <div className="text-xs text-muted-foreground space-y-1">
          {conditions.map((condition, index) => (
            <div key={index} className="flex items-start gap-1.5">
              <span className="text-primary mt-0.5">•</span>
              <span>{condition}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
