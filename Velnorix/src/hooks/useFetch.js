import { useCallback, useEffect, useState } from "react";
import { apiGet } from "../api/client";

export default function useFetch(path) {
  const [state, setState] = useState({ data: null, status: "loading", error: "" });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    let active = true;
    setState((s) => ({ ...s, status: "loading", error: "" }));

    apiGet(path)
      .then((data) => active && setState({ data, status: "ready", error: "" }))
      .catch(
        (err) =>
          active && setState({ data: null, status: "error", error: err.message })
      );

    return () => {
      active = false;
    };
  }, [path, tick]);

  const reload = useCallback(() => setTick((t) => t + 1), []);

  return { ...state, reload };
}