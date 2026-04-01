import Router from "express"
import { initiatePayment } from "../payment.service";

const router = Router();

router.post("/initiate", async (req,res) => {
    const { userId, qrLink } = req.body;
    try {
        const PaymentResponse = await initiatePayment(userId, qrLink);
        res.json({
            message : "Payment initiated successfully",
            data : PaymentResponse
        })

    } catch (error) {
        throw error;
    }
}
)

export default router;