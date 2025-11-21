/**
 * Intelligent Search Hook
 * React hook for weighted search with filtering and persistence
 */

import { useState, useEffect, useMemo } from 'react';
import { weightedSearch, type SearchResult } from '@/services/fuzzySearch';

export interface SearchFilter {
  id: string;
  label: string;
  value: any;
  type: 'select' | 'range' | 'checkbox' | 'date';
  options?: { value: any; label: string }[];
}

export interface UseIntelligentSearchOptions<T> {
  items: T[];
  searchKeys: string[];
  weights?: Record<string, number>;
  filters?: SearchFilter[];
  persistKey?: string;
}

export interface UseIntelligentSearchReturn<T> {
  query: string;
  setQuery: (query: string) => void;
  results: SearchResult<T>[];
  activeFilters: Record<string, any>;
  setFilter: (filterId: string, value: any) => void;
  clearFilters: () => void;
  isSearching: boolean;
  resultCount: number;
  hasActiveFilters: boolean;
}

export function useIntelligentSearch<T extends Record<string, any>>(
  options: UseIntelligentSearchOptions<T>
): UseIntelligentSearchReturn<T> {
  const {
    items,
    searchKeys,
    weights = {},
    filters = [],
    persistKey,
  } = options;

  const [query, setQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<Record<string, any>>({});
  const [isSearching, setIsSearching] = useState(false);

  // Load filters from localStorage
  useEffect(() => {
    if (persistKey) {
      const stored = localStorage.getItem(`search_filters_${persistKey}`);
      if (stored) {
        try {
          setActiveFilters(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to load search filters:', e);
        }
      }
    }
  }, [persistKey]);

  // Save filters to localStorage
  useEffect(() => {
    if (persistKey) {
      localStorage.setItem(
        `search_filters_${persistKey}`,
        JSON.stringify(activeFilters)
      );
    }
  }, [activeFilters, persistKey]);

  // Apply filters to items
  const filteredItems = useMemo(() => {
    let result = [...items];

    for (const [filterId, value] of Object.entries(activeFilters)) {
      if (value === undefined || value === null || value === '') continue;

      const filter = filters.find(f => f.id === filterId);
      if (!filter) continue;

      if (filter.type === 'select') {
        result = result.filter(item => item[filterId] === value);
      } else if (filter.type === 'checkbox') {
        if (value === true) {
          result = result.filter(item => item[filterId] === true);
        }
      } else if (filter.type === 'range') {
        const [min, max] = value;
        result = result.filter(item => {
          const itemValue = Number(item[filterId]);
          return itemValue >= min && itemValue <= max;
        });
      } else if (filter.type === 'date') {
        const [start, end] = value;
        result = result.filter(item => {
          const itemDate = new Date(item[filterId]).getTime();
          return itemDate >= start && itemDate <= end;
        });
      }
    }

    return result;
  }, [items, activeFilters, filters]);

  // Perform search
  const results = useMemo(() => {
    setIsSearching(true);

    const searchResults = weightedSearch(filteredItems, query, {
      keys: searchKeys,
      weights,
      threshold: 0.2,
    });

    setIsSearching(false);
    return searchResults;
  }, [filteredItems, query, searchKeys, weights]);

  const setFilter = (filterId: string, value: any) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterId]: value,
    }));
  };

  const clearFilters = () => {
    setActiveFilters({});
  };

  const hasActiveFilters = Object.values(activeFilters).some(
    v => v !== undefined && v !== null && v !== ''
  );

  return {
    query,
    setQuery,
    results,
    activeFilters,
    setFilter,
    clearFilters,
    isSearching,
    resultCount: results.length,
    hasActiveFilters,
  };
}

/**
 * Hook for managing search history
 */
export function useSearchHistory(key: string, maxItems: number = 10) {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(`search_history_${key}`);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load search history:', e);
      }
    }
  }, [key]);

  const addToHistory = (query: string) => {
    if (!query.trim()) return;

    setHistory(prev => {
      const filtered = prev.filter(q => q !== query);
      const updated = [query, ...filtered].slice(0, maxItems);
      localStorage.setItem(`search_history_${key}`, JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem(`search_history_${key}`);
  };

  return { history, addToHistory, clearHistory };
}
