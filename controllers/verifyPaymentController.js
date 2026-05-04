import crypto from "crypto";
import Payment from "../models/paymentModel.js";

export const verifyPayment = async (req, res) => {
  try {
    // Support both camelCase API keys and Razorpay-style keys from client
    const paymentId = req.body?.paymentId ?? req.body?.razorpay_payment_id;
    const orderId = req.body?.orderId ?? req.body?.razorpay_order_id;
    const razorpaySignature = req.body?.razorpaySignature ?? req.body?.razorpay_signature;

    if (!paymentId || !orderId || !razorpaySignature) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: paymentId, orderId, razorpaySignature.",
      });
    }

    const secret =
      process.env.RAZORPAY_TEST_KEY_SECRET ||
      process.env.RAZORPAY_KEY_SECRET ||
      process.env.PAYMENT_WEBHOOK_SECRET;

    if (!secret) {
      return res.status(500).json({
        success: false,
        message: "Payment verification secret is missing in environment variables.",
      });
    }

    const body = `${orderId}|${paymentId}`;
    const expected = crypto.createHmac("sha256", secret).update(body).digest("hex");
    const isValid = expected === razorpaySignature;

    const payment = await Payment.findByIdAndUpdate(
      paymentId,
      { status: isValid ? "paid" : "failed" },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({
        success: false,
        message:
          "Payment record not found. For /api/payments/verify, paymentId must be the Mongo _id of the payment document (not the Razorpay payment id).",
      });
    }

    return res.status(isValid ? 200 : 400).json({
      success: isValid,
      message: isValid ? "Payment verified successfully." : "Payment verification failed.",
      data: payment,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
