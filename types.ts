// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata?: Record<string, unknown>;
  type: string;
  created_at?: string;
  modified_at?: string;
  thumbnail?: string;
  published_at?: string;
}

// Metafield representation from a Cosmic object type
export interface Metafield {
  key: string;
  title: string;
  type: string;
  value?: unknown;
}

// Cosmic Object Type
export interface ObjectType {
  slug: string;
  title: string;
  singular?: string;
  plural?: string;
  metafields?: Metafield[];
  emoji?: string;
}

// Cosmic image/file metafield value
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Generic API response shapes
export interface CosmicObjectsResponse {
  objects: CosmicObject[];
  total: number;
  limit: number;
  skip: number;
}

export interface CosmicObjectResponse {
  object: CosmicObject;
}

export interface CosmicObjectTypesResponse {
  object_types: ObjectType[];
}

// Type guard for objects that carry a status
export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}