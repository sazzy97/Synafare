// PaletteKit Semantic AI Search matching engine (Lightweight Vector Space Model)

import { UIAsset } from '@/data/assetsData';

// 1. Core Semantic concept dimensions mapping
const SEMANTIC_CONCEPTS = [
  'fintech', 'finance', 'bank', 'crypto', 'transaction', 'wallet', 'stripe', 'checkout',
  'dashboard', 'analytics', 'chart', 'stats', 'metrics', 'admin', 'saas', 'business',
  'minimal', 'clean', 'simple', 'flat', 'modern', 'elegant',
  'hero', 'landing', 'header', 'banner', 'button', 'cta', 'input', 'form',
  'pricing', 'cost', 'subscription', 'pricing-plan', 'tier',
  'healthcare', 'doctor', 'patient', 'medical', 'pulse', 'schedule', 'appointment',
  'ai', 'generative', 'prompt', 'chatbot', 'model', 'automation', 'chat',
  'onboarding', 'login', 'signup', 'register', 'portal', 'auth',
  'mobile', 'app', 'phone', 'ui', 'interface', 'card', 'grid',
  'blue', 'pink', 'cyan', 'purple', 'green', 'indigo', 'dark', 'light', 'glow'
];

// Synonym groups mapping terms back to our semantic concept keys
const SYNONYMS: Record<string, string[]> = {
  fintech: ['finance', 'bank', 'crypto', 'transaction', 'wallet', 'stripe', 'checkout', 'payment', 'money', 'billing'],
  dashboard: ['analytics', 'chart', 'stats', 'metrics', 'admin', 'dashboard', 'panel', 'report', 'graphs'],
  minimal: ['clean', 'simple', 'flat', 'minimalist', 'sleek', 'linear'],
  hero: ['landing', 'header', 'banner', 'intro', 'welcome', 'headline'],
  pricing: ['cost', 'subscription', 'pricing-plan', 'tier', 'plan', 'billing', 'price', 'checkout'],
  healthcare: ['doctor', 'patient', 'medical', 'pulse', 'schedule', 'appointment', 'clinical', 'health', 'hospital'],
  ai: ['generative', 'prompt', 'chatbot', 'model', 'automation', 'chat', 'openai', 'gpt', 'smart', 'copilot'],
  onboarding: ['login', 'signup', 'register', 'portal', 'auth', 'signin', 'verification', 'credential', 'welcome'],
  mobile: ['app', 'phone', 'ui', 'interface', 'mobile-ui', 'ios', 'android', 'handset']
};

// Helper to expand token matches to synonyms
function expandToken(token: string): string[] {
  const matches: string[] = [token];
  for (const [key, list] of Object.entries(SYNONYMS)) {
    if (key === token || list.includes(token)) {
      matches.push(key);
      list.forEach(item => {
        if (!matches.includes(item)) matches.push(item);
      });
    }
  }
  return matches;
}

// Tokenize text: lowercase, remove punctuation, split by whitespace
function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

// Build a concept weight vector for a given text query/asset metadata
function buildConceptVector(tokens: string[], asset?: any): number[] {
  const vector = new Array(SEMANTIC_CONCEPTS.length).fill(0);
  
  // Mapped expanded tokens
  const expandedQuery = tokens.flatMap(expandToken);

  SEMANTIC_CONCEPTS.forEach((concept, index) => {
    // 1. Text matches
    let weight = 0;
    
    // Check if query matches concept or its synonyms
    const conceptGroup = [concept, ...(SYNONYMS[concept] || [])];
    
    expandedQuery.forEach((qToken: string) => {
      if (conceptGroup.includes(qToken)) {
        weight += 1.0;
      }
    });

    // If parsing an asset, add additional tags and category weighting
    if (asset) {
      const assetTokens = tokenize(`${asset.name} ${asset.description || ''}`);
      const categoryTokens = tokenize(asset.category || '');
      const tagTokens = (asset.tags || []).flatMap((t: string) => tokenize(t));

      // Category match: high weight
      categoryTokens.forEach((catT: string) => {
        if (conceptGroup.includes(catT)) weight += 4.0;
      });

      // Name / Title match: high weight
      const nameTokens = tokenize(asset.name);
      nameTokens.forEach((nameT: string) => {
        if (conceptGroup.includes(nameT)) weight += 5.0;
      });

      // Tag match: medium weight
      tagTokens.forEach((tagT: string) => {
        if (conceptGroup.includes(tagT)) weight += 3.0;
      });

      // Description match: low weight
      assetTokens.forEach((descT: string) => {
        if (conceptGroup.includes(descT)) weight += 1.0;
      });
    }

    vector[index] = weight;
  });

  return vector;
}

// Compute Cosine Similarity between vector A and vector B
function cosineSimilarity(vecA: number[], vecB: number[]): number {
  let dotProduct = 0;
  let normA = 0;
  let normB = 0;
  
  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }
  
  if (normA === 0 || normB === 0) return 0;
  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
}

/**
 * Semantic Vector Search engine.
 * Ranks assets by relevance, falling back to substring keyword search if no concepts match.
 */
export function semanticSearch(query: string, assets: any[]): any[] {
  if (!query || !query.trim()) return assets;

  const queryTokens = tokenize(query);
  const queryVector = buildConceptVector(queryTokens);

  // Check if query vector is all zeros (no semantic concepts matching vocabulary)
  const isZeroVector = queryVector.every(val => val === 0);

  if (isZeroVector) {
    // FALLBACK: Substring keyword scan
    const queryLower = query.toLowerCase();
    return assets.filter(
      (asset) =>
        asset.name.toLowerCase().includes(queryLower) ||
        (asset.description || '').toLowerCase().includes(queryLower) ||
        (asset.category || '').toLowerCase().includes(queryLower)
    );
  }

  // Calculate similarity score for each asset
  const scored = assets.map(asset => {
    const assetTokens = tokenize(`${asset.name} ${asset.description || ''}`);
    const assetVector = buildConceptVector(assetTokens, asset);
    const score = cosineSimilarity(queryVector, assetVector);
    return { asset, score };
  });

  // Sort by score in descending order
  scored.sort((a, b) => b.score - a.score);

  // Return sorted items (either filter those with score > 0 or return full sorted lists)
  // Filtering items with score > 0 makes search clean, but we can fallback to full sorted list if matches are low
  const results = scored.map(item => item.asset);
  
  // If the top match score is very low, let's append substring fallbacks at the bottom
  if (scored[0].score < 0.1) {
    const queryLower = query.toLowerCase();
    const fallbackItems = assets.filter(
      (a) =>
        !results.includes(a) &&
        (a.name.toLowerCase().includes(queryLower) ||
         (a.description || '').toLowerCase().includes(queryLower))
    );
    return [...results, ...fallbackItems];
  }

  return results;
}
