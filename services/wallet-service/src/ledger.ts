import { validateUserId } from "./utils/validation";

type Transaction = {
  userId: string;
  amount: number;
  type: "credit" | "debit";
  timestamp: number;
};
const transactions : Transaction[] = [];

export function addTransaction(userId: string, amount : number, type : "credit" | "debit") {
    const normalizedUserId = validateUserId(userId);

    const transaction = {
        userId : normalizedUserId,
        amount,
        type,
        timestamp : Date.now()
    }

    transactions.push(transaction);
    return transaction;
}

export function getTransactions(userId : string){
    const normalizedUserId = validateUserId(userId);
    return transactions.filter(t => t.userId === normalizedUserId);
}

export function getAllTransactions() {
    return transactions;
}