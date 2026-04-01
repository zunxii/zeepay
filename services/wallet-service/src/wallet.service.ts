import { addTransaction } from "./ledger";
import { validateUserId } from "./utils/validation";

const wallets = new Map<string, number>();

//  Create Wallet
export function createWallet(userId: string) {
  const normalizedUserId = validateUserId(userId)

  if (wallets.has(normalizedUserId)) {
    throw new Error("Wallet already exists");
  }

  const balance = 0;
  wallets.set(normalizedUserId, balance);
  return {
    userId: normalizedUserId,
    balance,
  };
}

//  Get Wallet
export function getWallet(userId: string) {
  const normalizedUserId = validateUserId(userId);

  if (!wallets.has(normalizedUserId)) {
    throw new Error("Wallet not found");
  }

  const balance = wallets.get(normalizedUserId)!;

  return {
    userId: normalizedUserId,
    balance,
  };
}

//  Credit
export function credit(userId: string, amount: number) {
  if (amount <= 0) {
    throw new Error("Invalid amount");
  }

  const normalizedUserId = validateUserId(userId);

  if (!wallets.has(normalizedUserId)) {
    throw new Error("Wallet not found");
  }

  const currentBalance = wallets.get(normalizedUserId)!;
  const newBalance = currentBalance + amount;

  wallets.set(normalizedUserId, newBalance);
  const transaction = addTransaction(normalizedUserId, amount, "credit")
  return {
    userId: normalizedUserId,
    balance: newBalance,
    transaction
  };
}

//  Debit
export function debit(userId: string, amount: number) {
  if (amount <= 0) {
    throw new Error("Invalid amount");
  }
  
  const normalizedUserId = validateUserId(userId);

  if (!wallets.has(normalizedUserId)) {
    throw new Error("Wallet not found");
  }

  const currentBalance = wallets.get(normalizedUserId)!;

  if (currentBalance < amount) {
    throw new Error("Insufficient balance");
  }

  const newBalance = currentBalance - amount;

  wallets.set(normalizedUserId, newBalance);
  const transaction = addTransaction(normalizedUserId, amount, "debit")
  return {
    userId: normalizedUserId,
    balance: newBalance,
    transaction
  };
}