const BASE = import.meta.env.VITE_API_URL;

const request = async (path, options = {}) => {
  if (!BASE) throw new Error("VITE_API_URL is not set");

  const res = await fetch(`${BASE}${path}`, options);
  const data = await res.json().catch(() => ({}));

  if (!res.ok || data.success === false) {
    throw new Error(data.message || "Request failed");
  }
  return data;
};

export const apiGet = (path) => request(path);

// JSON ya FormData (file upload) dono chalega
export const apiPost = (path, body) => {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  return request(path, {
    method: "POST",
    headers: isForm ? undefined : { "Content-Type": "application/json" },
    body: isForm ? body : JSON.stringify(body),
  });
};