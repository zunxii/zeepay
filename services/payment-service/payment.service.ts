import { parseQR } from "./qr-parser";
import { validateUserId } from "./utils/validation";

type PaymentResponse = {
  status: "success";
  transactionId: string;
  amount: number;
  payee: string;
  timestamp: number;
};

//  MAIN ORCHESTRATOR
export async function initiatePayment(
  userId: string,
  qrLink: string
): Promise<PaymentResponse> {

  const normalizedUserId = validateUserId(userId);
  const { payee, amount } = parseQR(qrLink);

  await debitWallet(normalizedUserId, amount);

  const transactionId = crypto.randomUUID();

  return {
    status: "success",
    transactionId,
    amount,
    payee,
    timestamp: Date.now(),
  };
}

export async function debitWallet(userId: string, amount: number) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000); // 5s timeout

  try {
    const response = await fetch("http://localhost:3002/wallet/debit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ userId, amount }),
      signal: controller.signal,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data?.message || "Wallet service error");
    }

    return data;
  } catch (error: any) {
    if (error.name === "AbortError") {
      throw new Error("Wallet service timeout");
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}