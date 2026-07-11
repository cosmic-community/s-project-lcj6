import { createBucketClient } from '@cosmicjs/sdk'
import {
  hasStatus,
  type CosmicObject,
  type ObjectType,
  type CosmicImage,
} from '@/types'

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
})

// Safely render any metadata field as a string
export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && field !== null && 'value' in field) {
    const val = (field as { value: unknown }).value
    if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
      return String(val)
    }
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key)
  }
  return ''
}

// Attempt to extract an imgix image url from a metadata field
export function getImageUrl(field: unknown): string | null {
  if (!field) return null
  if (typeof field === 'object' && field !== null && 'imgix_url' in field) {
    return (field as CosmicImage).imgix_url
  }
  return null
}

// Fetch all object types from the bucket
export async function getObjectTypes(): Promise<ObjectType[]> {
  try {
    const response = await cosmic.objectTypes.find()
    const types = (response.object_types as ObjectType[]) || []
    return types
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch object types')
  }
}

// Fetch a single object type by slug
export async function getObjectType(slug: string): Promise<ObjectType | null> {
  try {
    const response = await cosmic.objectTypes.findOne(slug)
    return (response.object_type as ObjectType) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch object type')
  }
}

// Fetch all objects for a given type
export async function getObjectsByType(typeSlug: string): Promise<CosmicObject[]> {
  try {
    const response = await cosmic.objects
      .find({ type: typeSlug })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail', 'type', 'created_at'])
      .depth(1)
    return (response.objects as CosmicObject[]) || []
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch objects')
  }
}

// Fetch a single object by type and slug
export async function getObject(
  typeSlug: string,
  slug: string
): Promise<CosmicObject | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: typeSlug, slug })
      .depth(1)
    return (response.object as CosmicObject) || null
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch object')
  }
}

// Fetch a limited set of recent objects across a type (for homepage previews)
export async function getRecentObjects(
  typeSlug: string,
  limit = 3
): Promise<CosmicObject[]> {
  try {
    const response = await cosmic.objects
      .find({ type: typeSlug })
      .props(['id', 'title', 'slug', 'metadata', 'thumbnail', 'type'])
      .depth(1)
      .limit(limit)
    return (response.objects as CosmicObject[]) || []
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch recent objects')
  }
}