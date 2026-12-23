import { useCallback, useEffect, useState } from "react";

export default function useInbox(fetcher, listKey, initialFilters = {}) {
  const [filters, setFilters] = useState(initialFilters);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [tick, setTick] = useState(0);
  const [state, setState] = useState({
    items: [],
    total: 0,
    pages: 1,
    counts: {},
    loading: true,
    error: "",
  });

  // Search: typing rukne ke 0.4 sec baad hi request jaye
  useEffect(() => {
    const t = setTimeout(() => {
      setSearch(searchInput.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput]);

  const filterKey = JSON.stringify(filters);

  useEffect(() => {
    let active = true;
    setState((s) => ({ ...s, loading: true, error: "" }));

    const params = { page, limit: 20, search: search || undefined };
    Object.entries(filters).forEach(([k, v]) => {
      params[k] = v === "" ? undefined : v;
    });

    fetcher(params)
      .then(({ data }) => {
        if (!active) return;
        setState({
          items: data[listKey],
          total: data.total,
          pages: data.pages,
          counts: data.counts || {},
          loading: false,
          error: "",
        });
      })
      .catch((err) => {
        if (!active) return;
        setState((s) => ({
          ...s,
          loading: false,
          error: err.response?.data?.message || "Failed to load data",
        }));
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterKey, search, page, tick]);

  const setFilter = useCallback((key, value) => {
    setFilters((f) => ({ ...f, [key]: value }));
    setPage(1);
  }, []);

  const refresh = useCallback(() => setTick((t) => t + 1), []);

  const patchItem = useCallback((id, changes) => {
    setState((s) => ({
      ...s,
      items: s.items.map((i) => (i._id === id ? { ...i, ...changes } : i)),
    }));
  }, []);

  const removeItem = useCallback((id) => {
    setState((s) => ({
      ...s,
      items: s.items.filter((i) => i._id !== id),
      total: Math.max(0, s.total - 1),
    }));
  }, []);

  return {
    ...state,
    filters,
    setFilter,
    searchInput,
    setSearchInput,
    search,
    page,
    setPage,
    refresh,
    patchItem,
    removeItem,
  };
}