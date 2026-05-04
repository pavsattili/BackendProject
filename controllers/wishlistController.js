import Wishlist from "../models/wishlistModel.js";

const ensureWishlist = async (userId) => {
  let wishlist = await Wishlist.findOne({ user: userId });
  if (!wishlist) {
    wishlist = await Wishlist.create({ user: userId, productIds: [] });
  }
  return wishlist;
};

export const getWishlist = async (req, res) => {
  try {
    const wishlist = await ensureWishlist(req.user?.userId);
    return res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.body;
    const wishlist = await ensureWishlist(req.user?.userId);
    const exists = wishlist.productIds.includes(productId);

    if (!exists) {
      wishlist.productIds.push(productId);
      await wishlist.save();
    }

    return res.status(200).json({
      success: true,
      message: "Wishlist updated successfully.",
      data: wishlist,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;
    const wishlist = await ensureWishlist(req.user?.userId);
    wishlist.productIds = wishlist.productIds.filter((product) => product !== productId);
    await wishlist.save();

    return res.status(200).json({
      success: true,
      message: "Product removed from wishlist.",
      data: wishlist,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
