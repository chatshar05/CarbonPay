export const addTransaction = (transaction) => {

  const stored = localStorage.getItem("transactions");
  const transactions = stored ? JSON.parse(stored) : [];

  const updated = [transaction, ...transactions];

  localStorage.setItem("transactions", JSON.stringify(updated));

  window.dispatchEvent(new Event("transactionUpdate"));

};