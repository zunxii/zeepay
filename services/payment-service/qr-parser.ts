export type ParsedQR = {
  payee: string;
  amount: number;
  name?: string;
};

export function parseQR(qrData: string): ParsedQR {
  if (!qrData || typeof qrData !== "string") {
    throw new Error("Invalid QR data");
  }

  // Ensure it starts with UPI scheme
  if (!qrData.startsWith("upi://pay")) {
    throw new Error("Invalid UPI QR format");
  }

  // Extract query string
  const queryIndex = qrData.indexOf("?");
  if (queryIndex === -1) {
    throw new Error("Malformed QR data");
  }

  const queryString = qrData.slice(queryIndex + 1);

  // Parse params
  const params = new URLSearchParams(queryString);

  const payee = params.get("pa");
  const name = params.get("pn");
  const amountStr = params.get("am");

  // Validate required fields
  if (!payee) {
    throw new Error("Missing payee (pa)");
  }

  if (!amountStr) {
    throw new Error("Missing amount (am)");
  }

  const amount = Number(amountStr);

  if (isNaN(amount) || amount <= 0) {
    throw new Error("Invalid amount");
  }

  return {
    payee,
    amount,
    ...(name && { name }),
  };
}