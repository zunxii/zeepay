import express from "express"
import cors from "cors"
import paymentRoutes from "./routes/payment.routes";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req,res) => {
  res.status(200).json({ status: "OK", service: "payment-service" });
});
app.use("/payments", paymentRoutes);
const PORT = process.env.PORT || 3003;

app.listen(PORT, () => {
  console.log(` Payment Service running on port ${PORT}`);
});
