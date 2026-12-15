// useApiData.js - our custom hook. It loads data and tells us if it is
// loading, finished, or if there was an error.
import { useState, useEffect } from "react";
import { getFromTmdb } from "../src/api/tmdb";

export default function useApiData(endpoint, params = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Turn params into text so useEffect can tell when they change
  const paramsText = JSON.stringify(params);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const result = await getFromTmdb(endpoint, params);
        setData(result);
      } catch (err) {
        setError("Could not load data. Check your internet and your API key.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [endpoint, paramsText]);

  return { data, loading, error };
}
