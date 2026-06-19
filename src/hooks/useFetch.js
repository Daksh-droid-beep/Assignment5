import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Custom React hook for API data fetching.
 * Features:
 * - Automatically fetches data when URL changes.
 * - Handles loading and error states.
 * - Exposes a memoized refetch function for manual reload/retry.
 * - Cleans up active fetch requests on unmount to avoid memory leaks.
 * 
 * @param {string} url - The endpoint URL to fetch data from.
 * @returns {object} { data, loading, error, refetch }
 */
export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Keep a mutable reference to the latest URL to prevent stale closures in refetch
  const urlRef = useRef(url);
  useEffect(() => {
    urlRef.current = url;
  }, [url]);

  // Core fetch logic memoized using useCallback
  const fetchData = useCallback(async (signal) => {
    const currentUrl = urlRef.current;
    if (!currentUrl) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(currentUrl, { signal });
      
      // Handle invalid response status codes (e.g. 404, 500)
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
      }
      
      // Parse JSON
      const json = await response.json();
      
      // Handle empty data condition
      if (!json || (Array.isArray(json) && json.length === 0)) {
        setData([]);
      } else {
        setData(json);
      }
    } catch (err) {
      // Avoid setting error state if fetch was aborted on unmount
      if (err.name !== 'AbortError') {
        setError(err.message || 'Network error occurred. Please try again.');
        setData(null);
      }
    } finally {
      // Ensure state updates are only made if request wasn't aborted
      if (!signal || !signal.aborted) {
        setLoading(false);
      }
    }
  }, []);

  // Effect to automatically fetch data when URL changes
  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);

    // Clean up active fetch on unmount or URL change
    return () => {
      controller.abort();
    };
  }, [url, fetchData]);

  // Manually trigger a re-fetch of the current URL
  const refetch = useCallback(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData]);

  return { data, loading, error, refetch };
}
