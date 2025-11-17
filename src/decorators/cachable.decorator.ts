import { serialize } from 'v8';

// Simple in-memory cache store
const cache = new Map<string, { value: any, expiry: number }>();

/**
 * Custom cache decorator for methods.
 * Caches the result of a method call based on its arguments.
 *
 * @param ttl Time-to-live in seconds for the cached value. Defaults to 5 minutes.
 */
export function Cacheable(ttl: number = 300) {
    return function (
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const originalMethod = descriptor.value;

        descriptor.value = async function (...args: any[]) {
            // Create a unique cache key based on the method name and its arguments.
            const cacheKey = `${propertyKey}:${serialize(args).toString('hex')}`;

            // Check if the value is in the cache and not expired.
            const cachedItem = cache.get(cacheKey);
            if (cachedItem && Date.now() < cachedItem.expiry) {
                // Cache HIT for ${propertyKey} with key ${cacheKey}`).
                return cachedItem.value;
            }

            // Cache MISS for ${propertyKey} with key ${cacheKey}.
            // Execute the original method.
            const result = await originalMethod.apply(this, args);

            // Cache the result with its expiry time.
            cache.set(cacheKey, { value: result, expiry: Date.now() + (ttl * 1000) });

            return result;
        };

        return descriptor;
    };
}

