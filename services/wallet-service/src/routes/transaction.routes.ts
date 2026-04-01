import { Router } from "express";
import { getTransactions } from "../ledger";
import { getAllTransactions } from "../ledger";

const router = Router();

router.get("/", (req, res) => {
  const userId = req.query.userId as string;

  try {
    const txns = getTransactions(userId);

    res.json({
      userId,
      transactions: txns
    });

  } catch (err: any) {
    res.status(400).json({
      message: err.message
    });
  }
});

router.get("/all", (req, res) => {
  try {
    const txns = getAllTransactions();
    res.json({ transactions: txns });
  } catch (err: any) {
    res.status(400).json({
      message: err.message
    });
  }
});

export default router;