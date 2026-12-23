import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { getStats } from "../api/inboxApi";
import { useAuth } from "./AuthContext";

const StatsContext = createContext({
  stats: null,
  recent: null,
  refresh: () => {},
});

export function StatsProvider({ children }) {
  const { admin } = useAuth();
  const loggedIn = !!admin;
  const [data, setData] = useState({ stats: null, recent: null });

  const refresh = useCallback(async () => {
    try {
      const { data: res } = await getStats();
      setData({ stats: res.stats, recent: res.recent });
    } catch {
      /* badge ke liye error dikhane ki zarurat nahi */
    }
  }, []);

  useEffect(() => {
    if (!loggedIn) {
      setData({ stats: null, recent: null });
      return;
    }

    refresh();
    const id = setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    return () => {
      clearInterval(id);
      window.removeEventListener("focus", refresh);
    };
  }, [loggedIn, refresh]);

  return (
    <StatsContext.Provider value={{ ...data, refresh }}>
      {children}
    </StatsContext.Provider>
  );
}

export const useStats = () => useContext(StatsContext);