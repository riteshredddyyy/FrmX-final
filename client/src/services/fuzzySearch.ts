/**
 * Fuzzy Search Service
 * Advanced search with typo tolerance and weighted scoring
 */

export interface SearchResult<T> {
  item: T;
  score: number;
  matches: SearchMatch[];
}

export interface SearchMatch {
  field: string;
  indices: [number, number][];
}

export interface SearchOptions {
  keys: string[];
  threshold?: number;
  includeScore?: boolean;
  includeMatches?: boolean;
  minMatchCharLength?: number;
}

/**
 * Calculate Levenshtein distance (edit distance) between two strings
 */
function levenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = [];

  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }

  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

/**
 * Calculate fuzzy match score (0-1, higher is better)
 */
function calculateScore(query: string, target: string): number {
  const queryLower = query.toLowerCase();
  const targetLower = target.toLowerCase();

  // Exact match
  if (queryLower === targetLower) return 1.0;

  // Starts with query
  if (targetLower.startsWith(queryLower)) return 0.9;

  // Contains query
  if (targetLower.includes(queryLower)) return 0.7;

  // Fuzzy match using Levenshtein distance
  const distance = levenshteinDistance(queryLower, targetLower);
  const maxLength = Math.max(query.length, target.length);
  const similarity = 1 - distance / maxLength;

  return Math.max(0, similarity);
}

/**
 * Search through array with fuzzy matching
 */
export function fuzzySearch<T extends Record<string, any>>(
  items: T[],
  query: string,
  options: SearchOptions
): SearchResult<T>[] {
  const {
    keys,
    threshold = 0.3,
    includeScore = true,
    includeMatches = false,
  } = options;

  if (!query || query.trim() === '') {
    return items.map(item => ({ item, score: 1, matches: [] }));
  }

  const results: SearchResult<T>[] = [];

  for (const item of items) {
    let bestScore = 0;
    const matches: SearchMatch[] = [];

    for (const key of keys) {
      const value = String(item[key] || '');
      const score = calculateScore(query, value);

      if (score > bestScore) {
        bestScore = score;
      }

      if (includeMatches && score > threshold) {
        matches.push({ field: key, indices: [] });
      }
    }

    if (bestScore >= threshold) {
      results.push({ item, score: bestScore, matches });
    }
  }

  // Sort by score (highest first)
  results.sort((a, b) => b.score - a.score);

  return results;
}

/**
 * Get search suggestions based on trending and popular queries
 */
export function getSearchSuggestions(
  query: string,
  trendingSearches: string[],
  limit: number = 5
): string[] {
  if (!query) return trendingSearches.slice(0, limit);

  const suggestions = fuzzySearch(
    trendingSearches.map(s => ({ term: s })),
    query,
    { keys: ['term'], threshold: 0.4 }
  );

  return suggestions
    .slice(0, limit)
    .map(s => s.item.term);
}

/**
 * Weighted search scoring with boost factors
 */
export interface WeightedSearchOptions extends SearchOptions {
  weights?: Record<string, number>;
}

export function weightedSearch<T extends Record<string, any>>(
  items: T[],
  query: string,
  options: WeightedSearchOptions
): SearchResult<T>[] {
  const { keys, weights = {}, threshold = 0.3 } = options;

  const results: SearchResult<T>[] = [];

  for (const item of items) {
    let totalScore = 0;
    let totalWeight = 0;

    for (const key of keys) {
      const value = String(item[key] || '');
      const score = calculateScore(query, value);
      const weight = weights[key] || 1;

      totalScore += score * weight;
      totalWeight += weight;
    }

    const normalizedScore = totalWeight > 0 ? totalScore / totalWeight : 0;

    if (normalizedScore >= threshold) {
      results.push({ item, score: normalizedScore, matches: [] });
    }
  }

  results.sort((a, b) => b.score - a.score);

  return results;
}
