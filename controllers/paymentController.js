import Payment from "../models/paymentModel.js";

export const createPayment = async (req, res) => {
  try {
    const { orderId, amount, method } = req.body;

    // If the client accidentally sends Razorpay verification fields to this endpoint,
    // return a helpful 400 instead of a generic 500 from Mongoose validation.
    if (
      req.body?.razorpay_payment_id ||
      req.body?.razorpay_order_id ||
      req.body?.razorpay_signature
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Wrong endpoint. Use POST /api/payments/verify for Razorpay verification payloads.",
      });
    }

    if (!orderId || typeof amount !== "number" || !method) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields: orderId (string), amount (number), method (string).",
      });
    }

    const payment = await Payment.create({
      user: req.user?.userId,
      order: orderId,
      amount,
      method,
      status: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Payment initialized.",
      data: payment,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const getMyPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ user: req.user?.userId }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, data: payments });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
