/**
 * Smart Search Bar
 * Premium search with instant preview and trending suggestions
 */

import { useState, useRef, useEffect } from 'react';
import { Search, TrendingUp, Clock, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useSearchHistory } from '@/hooks/useIntelligentSearch';
import { cn } from '@/lib/utils';

export interface SearchPreviewItem {
  id: number | string;
  title: string;
  subtitle?: string;
  image?: string;
  badge?: string;
}

export interface SmartSearchBarProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  onSearch?: (query: string) => void;
  previewItems?: SearchPreviewItem[];
  trendingSearches?: string[];
  showPreview?: boolean;
  className?: string;
}

export function SmartSearchBar({
  placeholder = 'Search products, categories...',
  value,
  onChange,
  onSearch,
  previewItems = [],
  trendingSearches = [],
  showPreview = true,
  className,
}: SmartSearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { history, addToHistory } = useSearchHistory('marketplace', 10);

  const handleSearch = (query: string) => {
    if (query.trim()) {
      addToHistory(query);
      onSearch?.(query);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(value);
      inputRef.current?.blur();
    } else if (e.key === 'Escape') {
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    onChange(suggestion);
    handleSearch(suggestion);
    setIsFocused(false);
  };

  const hasContent = value.trim() !== '';
  const showDropdown = isFocused && (hasContent || history.length > 0 || trendingSearches.length > 0);

  return (
    <div className={cn('relative w-full', className)}>
      {/* Search Input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          onKeyDown={handleKeyDown}
          className="pl-9 pr-10 h-11 bg-background/60 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all"
        />
        {hasContent && (
          <button
            onClick={() => onChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Dropdown */}
      <AnimatePresence>
        {showDropdown && showPreview && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-2 w-full bg-card/95 backdrop-blur-xl border border-border/50 rounded-xl shadow-2xl overflow-hidden z-50"
          >
            {/* Preview Items (Search Results) */}
            {hasContent && previewItems.length > 0 && (
              <div className="p-2">
                <div className="text-xs font-medium text-muted-foreground px-3 py-2">
                  Search Results
                </div>
                {previewItems.slice(0, 5).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSuggestionClick(item.title)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors text-left"
                  >
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{item.title}</div>
                      {item.subtitle && (
                        <div className="text-xs text-muted-foreground truncate">
                          {item.subtitle}
                        </div>
                      )}
                    </div>
                    {item.badge && (
                      <Badge variant="secondary" className="text-xs">
                        {item.badge}
                      </Badge>
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Recent Searches */}
            {!hasContent && history.length > 0 && (
              <div className="p-2 border-t border-border/50">
                <div className="text-xs font-medium text-muted-foreground px-3 py-2 flex items-center gap-2">
                  <Clock className="h-3 w-3" />
                  Recent Searches
                </div>
                {history.slice(0, 5).map((query, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(query)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-accent/50 transition-colors text-left"
                  >
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{query}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Trending Searches */}
            {!hasContent && trendingSearches.length > 0 && (
              <div className="p-2 border-t border-border/50">
                <div className="text-xs font-medium text-muted-foreground px-3 py-2 flex items-center gap-2">
                  <TrendingUp className="h-3 w-3" />
                  Trending
                </div>
                <div className="flex flex-wrap gap-2 px-3 pb-2">
                  {trendingSearches.slice(0, 6).map((trend, index) => (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(trend)}
                      className="px-3 py-1.5 text-xs rounded-full bg-accent/50 hover:bg-accent transition-colors"
                    >
                      {trend}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {hasContent && previewItems.length === 0 && (
              <div className="p-8 text-center text-muted-foreground text-sm">
                No results found for "{value}"
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
