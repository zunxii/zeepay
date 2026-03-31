import { Router } from "express";
import { createWallet, credit, debit, getWallet } from "../wallet.service";

const router = Router();

/**
 * @route   POST /wallet/create
 * @desc    Create a new wallet
 */
router.post("/create", (req, res) => {
  const userid = req.body.userId;
  try {
    const wallet = createWallet(userid);
    res.json({
      message : "Wallet Created Successfully",
      data :  wallet
    })
  } catch (err : any) {
    res.status(400).json({
      message : err.message
    })
  }
  res.json({ message: "Create wallet route" });
});

/**
 * @route   GET /wallet
 * @desc    Get wallet details
 */
router.get("/", (req, res) => {
  const userid = req.query.userId as string;
  try {
    const wallet = getWallet(userid);
    res.json({
      userid : wallet.userId,
      balance : wallet.balance
    })
  } catch (error) {
    res.status(404).json({
      message : "Wallet not found"
    })  
  }
  res.json({ message: "Get wallet route" });
});

/**
 * @route   POST /wallet/credit
 * @desc    Credit money to wallet
 */
router.post("/credit", (req, res) => {
  const { userId, amount } = req.body;
  try {
    const wallet = credit(userId, amount);
    res.json({
      message : "Money credited successfully",
      data :  wallet
    })
  } catch (err : any) {
    res.status(400).json({
      message : err.message
    })
  }
});

/**
 * @route   POST /wallet/debit
 * @desc    Debit money from wallet
 */
router.post("/debit", (req, res) => {
   const { userId, amount } = req.body;
   try {
    const wallet =  debit(userId, amount);
    res.json({
      message : "Money debited successfully",
      data :  wallet
    })
   } catch (error : any) {
    res.status(400).json({
      message : error.message
    })
   }
   
  });

export default router;