// Excel mein formula chalne se bachne ke liye (CSV injection protection)
const escapeCell = (value) => {
  let s = String(value ?? "");
  const looksLikePhone = /^\+\d[\d\s-]*$/.test(s);
  if (/^[=\-@\t\r]/.test(s) || (s.startsWith("+") && !looksLikePhone)) {
    s = `'${s}`;
  }
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

// columns: [{ label, value: (row) => ... }]
export const downloadCsv = (filename, columns, rows) => {
  const header = columns.map((c) => escapeCell(c.label)).join(",");
  const body = rows
    .map((row) => columns.map((c) => escapeCell(c.value(row))).join(","))
    .join("\n");

  // \uFEFF = Excel mein Hindi / special characters sahi dikhane ke liye
  const blob = new Blob(["\uFEFF" + header + "\n" + body], {
    type: "text/csv;charset=utf-8;",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
};