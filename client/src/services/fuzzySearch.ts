/**
 * Fuzzy Search Service
 * Provides intelligent search with typo tolerance and relevance scoring
 */

export interface SearchResult<T> {
  item: T;
  score: number;
  matches: string[];
}

export interface FuzzySearchOptions {
  keys: string[];
  threshold?: number;
  caseSensitive?: boolean;
}

/**
 * Simple Levenshtein distance calculation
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
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }

  return matrix[str2.length][str1.length];
}

/**
 * Calculate relevance score (0-1, where 1 is perfect match)
 */
function calculateScore(query: string, text: string, caseSensitive = false): number {
  if (!query || !text) return 0;

  const q = caseSensitive ? query : query.toLowerCase();
  const t = caseSensitive ? text : text.toLowerCase();

  // Exact match
  if (t === q) return 1.0;

  // Contains match
  if (t.includes(q)) return 0.8;

  // Fuzzy match using Levenshtein distance
  const distance = levenshteinDistance(q, t);
  const maxLength = Math.max(q.length, t.length);
  const similarity = 1 - distance / maxLength;

  return similarity * 0.6;
}

export function fuzzySearch<T extends Record<string, any>>(
  items: T[],
  query: string,
  options: FuzzySearchOptions
): SearchResult<T>[] {
  if (!query || query.trim() === "") {
    return items.map((item) => ({ item, score: 1, matches: [] }));
  }

  const { keys, threshold = 0.3, caseSensitive = false } = options;
  const results: SearchResult<T>[] = [];

  for (const item of items) {
    let maxScore = 0;
    const matches: string[] = [];

    for (const key of keys) {
      const value = item[key];
      if (typeof value === "string") {
        const score = calculateScore(query, value, caseSensitive);
        if (score > maxScore) {
          maxScore = score;
        }
        if (score >= threshold) {
          matches.push(key);
        }
      }
    }

    if (maxScore >= threshold) {
      results.push({ item, score: maxScore, matches });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}

export function highlightMatches(text: string, query: string): string {
  if (!query) return text;

  const regex = new RegExp(`(${query})`, "gi");
  return text.replace(regex, "<mark>$1</mark>");
}

/**
 * Weighted search with field importance
 */
export function weightedSearch<T extends Record<string, any>>(
  items: T[],
  query: string,
  options: FuzzySearchOptions & { weights?: Record<string, number> }
): SearchResult<T>[] {
  const { keys, weights = {}, threshold = 0.3, caseSensitive = false } = options;
  const results: SearchResult<T>[] = [];

  for (const item of items) {
    let totalScore = 0;
    let totalWeight = 0;
    const matches: string[] = [];

    for (const key of keys) {
      const value = item[key];
      const weight = weights[key] || 1;

      if (typeof value === "string") {
        const score = calculateScore(query, value, caseSensitive);
        totalScore += score * weight;
        totalWeight += weight;

        if (score >= threshold) {
          matches.push(key);
        }
      }
    }

    const averageScore = totalWeight > 0 ? totalScore / totalWeight : 0;

    if (averageScore >= threshold) {
      results.push({ item, score: averageScore, matches });
    }
  }

  return results.sort((a, b) => b.score - a.score);
}
