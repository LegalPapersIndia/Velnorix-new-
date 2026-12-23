import { useCallback, useEffect, useRef, useState } from "react";

export default function useNotice() {
  const [notice, setNotice] = useState(null);
  const timer = useRef(null);

  const show = useCallback((type, message) => {
    setNotice({ type, message });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(null), 3000);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return [notice, show];
}