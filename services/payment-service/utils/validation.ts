export function validateUserId(userId: string): string {
  if (!userId || userId.trim() === "") {
    throw new Error("Invalid userId");
  }
  return userId.trim();
}
