export const carbonFactors: Record<string, number> = {
  mobile: 0.05,
  electricity: 0.8,
  broadband: 0.1,
  water: 0.02,
  gas: 0.15,
  groceries: 0.2,
  dth: 0.05,
  postpaid: 0.05,
  transfer: 0.01
};

export const processPayment = (
  type: string,
  amount: number,
  details: any,
  addTransaction: any
) => {

  console.log("PROCESS PAYMENT RUNNING");

  const carbon = amount * 0.8;

  const transaction = {
    id: Date.now(),
    type,
    amount,
    carbon,
    details,
    status: "completed",
    date: new Date().toISOString()
  };

  console.log("Transaction created:", transaction);

  addTransaction(transaction);

};