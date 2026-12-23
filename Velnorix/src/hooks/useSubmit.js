import { useCallback, useState } from "react";

// Network / server ki error ko user ke liye saaf message mein badalta hai
export const friendlyError = (err) => {
  if (err?.name === "TypeError" || err?.message === "Failed to fetch") {
    return "Could not reach the server. Please check your internet connection and try again.";
  }
  return err?.message || "Something went wrong. Please try again.";
};

export default function useSubmit(submitFn) {
  const [status, setStatus] = useState("idle"); // idle | loading | success
  const [error, setError] = useState("");

  const submit = useCallback(
    async (...args) => {
      setStatus("loading");
      setError("");
      try {
        const res = await submitFn(...args);
        setStatus("success");
        return res;
      } catch (err) {
        setError(friendlyError(err));
        setStatus("idle");
        return null;
      }
    },
    [submitFn]
  );

  const reset = useCallback(() => {
    setStatus("idle");
    setError("");
  }, []);

  return { status, error, submit, reset };
}