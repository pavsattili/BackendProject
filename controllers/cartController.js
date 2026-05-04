import Cart from "../models/cartModel.js";

const ensureCart = async (userId) => {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }
  return cart;
};

export const getCart = async (req, res) => {
  try {
    const cart = await ensureCart(req.user?.userId);

    return res.status(200).json({ success: true, data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const cart = await ensureCart(req.user?.userId);

    const existingItem = cart.items.find((item) => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += Number(quantity);
    } else {
      cart.items.push({ productId, quantity: Number(quantity) });
    }

    await cart.save();
    return res.status(200).json({ success: true, message: "Item added to cart.", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const updateCartItem = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const cart = await ensureCart(req.user?.userId);
    const item = cart.items.find((it) => it.productId === productId);

    if (!item) {
      return res.status(404).json({ success: false, message: "Cart item not found." });
    }

    item.quantity = Number(quantity);
    await cart.save();
    return res.status(200).json({ success: true, message: "Cart updated.", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const removeCartItem = async (req, res) => {
  try {
    const { productId } = req.params;

    const cart = await ensureCart(req.user?.userId);
    cart.items = cart.items.filter((item) => item.productId !== productId);
    await cart.save();

    return res.status(200).json({ success: true, message: "Item removed from cart.", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const clearCart = async (req, res) => {
  try {
    const cart = await ensureCart(req.user?.userId);
    cart.items = [];
    await cart.save();

    return res.status(200).json({ success: true, message: "Cart cleared.", data: cart });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
