// Server se baat karne wale functions

// Har request isi function se guzarti hai
async function request(path, method = "GET", body) {
  const response = await fetch(`/api/transactions${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  // Server band ho to jawab JSON nahi hota, is liye us surat mein data null rakho
  const data = await response.json().catch(() => null);

  // fetch 400 ya 500 par khud error nahi deta, is liye yahan dekhna parta hai
  if (!response.ok) {
    throw new Error(data?.message ?? "Something went wrong. Please try again.");
  }

  return data;
}

// URLSearchParams filters ko "month=2026-12&category=Food" jaisa bana deta hai
export const getTransactions = (filters) => request(`?${new URLSearchParams(filters)}`);
export const addTransaction = (data) => request("", "POST", data);
export const updateTransaction = (id, data) => request(`/${id}`, "PUT", data);
export const deleteTransaction = (id) => request(`/${id}`, "DELETE");
