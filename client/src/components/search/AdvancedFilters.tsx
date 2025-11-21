/**
 * Advanced Filters Component
 * Persistent filters with smooth animations
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { cn } from '@/lib/utils';
import type { SearchFilter } from '@/hooks/useIntelligentSearch';

export interface AdvancedFiltersProps {
  filters: SearchFilter[];
  activeFilters: Record<string, any>;
  onFilterChange: (filterId: string, value: any) => void;
  onClearAll: () => void;
  className?: string;
}

export function AdvancedFilters({
  filters,
  activeFilters,
  onFilterChange,
  onClearAll,
  className,
}: AdvancedFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);

  const activeFilterCount = Object.values(activeFilters).filter(
    v => v !== undefined && v !== null && v !== ''
  ).length;

  return (
    <div className={cn('w-full', className)}>
      {/* Filter Toggle Button */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <SlidersHorizontal className="h-4 w-4 mr-2" />
        Filters
        {activeFilterCount > 0 && (
          <Badge
            variant="default"
            className="ml-2 h-5 min-w-[20px] px-1.5 bg-primary text-primary-foreground"
          >
            {activeFilterCount}
          </Badge>
        )}
        <ChevronDown
          className={cn(
            'h-4 w-4 ml-2 transition-transform',
            isOpen && 'rotate-180'
          )}
        />
      </Button>

      {/* Filter Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-4 p-4 bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl space-y-4">
              {/* Active Filters Summary */}
              {activeFilterCount > 0 && (
                <div className="flex items-center justify-between pb-4 border-b border-border/50">
                  <div className="flex items-center gap-2 flex-wrap">
                    {Object.entries(activeFilters).map(([key, value]) => {
                      if (value === undefined || value === null || value === '') return null;
                      const filter = filters.find(f => f.id === key);
                      if (!filter) return null;

                      let displayValue = String(value);
                      if (filter.type === 'range') {
                        displayValue = `${value[0]} - ${value[1]}`;
                      } else if (filter.type === 'select') {
                        const option = filter.options?.find(o => o.value === value);
                        displayValue = option?.label || String(value);
                      }

                      return (
                        <Badge
                          key={key}
                          variant="secondary"
                          className="gap-1.5"
                        >
                          <span className="text-xs">{filter.label}: {displayValue}</span>
                          <button
                            onClick={() => onFilterChange(key, undefined)}
                            className="hover:text-destructive transition-colors"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </Badge>
                      );
                    })}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={onClearAll}
                    className="text-xs"
                  >
                    Clear All
                  </Button>
                </div>
              )}

              {/* Filter Controls */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filters.map((filter) => (
                  <FilterControl
                    key={filter.id}
                    filter={filter}
                    value={activeFilters[filter.id]}
                    onChange={(value) => onFilterChange(filter.id, value)}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface FilterControlProps {
  filter: SearchFilter;
  value: any;
  onChange: (value: any) => void;
}

function FilterControl({ filter, value, onChange }: FilterControlProps) {
  if (filter.type === 'select') {
    return (
      <div className="space-y-2">
        <Label className="text-xs font-medium">{filter.label}</Label>
        <Select value={value || ''} onValueChange={onChange}>
          <SelectTrigger className="h-9">
            <SelectValue placeholder={`Select ${filter.label.toLowerCase()}`} />
          </SelectTrigger>
          <SelectContent>
            {filter.options?.map((option) => (
              <SelectItem key={String(option.value)} value={String(option.value)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    );
  }

  if (filter.type === 'checkbox') {
    return (
      <div className="flex items-center space-x-2">
        <Checkbox
          id={filter.id}
          checked={value === true}
          onCheckedChange={(checked) => onChange(checked)}
        />
        <Label
          htmlFor={filter.id}
          className="text-sm font-medium cursor-pointer"
        >
          {filter.label}
        </Label>
      </div>
    );
  }

  if (filter.type === 'range') {
    const [min, max] = value || [0, 100];
    return (
      <div className="space-y-2">
        <Label className="text-xs font-medium">
          {filter.label}: ₹{min} - ₹{max}
        </Label>
        <Slider
          min={0}
          max={10000}
          step={100}
          value={[min, max]}
          onValueChange={(newValue) => onChange(newValue)}
          className="mt-2"
        />
      </div>
    );
  }

  return null;
}
