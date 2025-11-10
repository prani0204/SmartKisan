import { useEffect, useState } from "react";
import api from "@/lib/apis";   // ✅ axios instance already configured

export function useDashboard(fieldId = "field-1") {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      setLoading(true);
      const res = await api.get(`/dashboard?fieldId=${fieldId}`);
      setData(res.data);
    } catch (err: any) {
      setError(err?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();               // initial load
    const id = setInterval(load, 10_000); // refresh every 10 sec
    return () => clearInterval(id);
  }, []);

  return { data, loading, error };
}
