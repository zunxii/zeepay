import express from "express";
import cors from "cors";
import walletRoutes from "./routes/wallet.routes";
const app = express();

app.use(cors());
app.use(express.json());
app.use("/wallet", walletRoutes);
app.get("/health", (req,res) => {
  res.status(200).json({ status: "OK", service: "wallet-service" });
});

const PORT = process.env.PORT || 3002;

app.listen(PORT, () => {
  console.log(` Wallet Service running on port ${PORT}`);
});