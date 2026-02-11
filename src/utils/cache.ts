// src/utils/cache.ts

/**
 * Simple in-memory cache for weather data per city.
 * Key: City string
 * Value: Cached weather response
 * TTL: Time to live in milliseconds
 */

interface CacheEntry<T> {
    data: T;
    timestamp: number;
}

export class InMemCache<T> {
    private cache: Map<string, CacheEntry<T>>;
    private ttl: number;

    /**
     * @param ttlSeconds TTL in seconds (default 60)
     */
    constructor(ttlSeconds: number = 60) {
        this.cache = new Map();
        this.ttl = ttlSeconds * 1000;
    }

    /**
     * Get entry from cache. Returns undefined if expired or not found.
     */
    public get(key: string): T | undefined {
        const entry = this.cache.get(key);
        if (!entry) {
            return undefined;
        }

        const now = Date.now();
        if (now - entry.timestamp > this.ttl) {
            this.cache.delete(key);
            return undefined;
        }

        return entry.data;
    }

    /**
     * Set entry in cache.
     */
    public set(key: string, data: T): void {
        this.cache.set(key, {
            data,
            timestamp: Date.now(),
        });
    }

    /**
     * Clear the cache.
     */
    public clear(): void {
        this.cache.clear();
    }
}
