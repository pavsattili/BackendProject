import Address from "../models/addressModel.js";

export const createAddress = async (req, res) => {
  try {
    const payload = { ...req.body, user: req.user?.userId };
    const address = await Address.create(payload);

    return res.status(201).json({
      success: true,
      message: "Address created successfully.",
      data: address,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const getMyAddresses = async (req, res) => {
  try {
    const addresses = await Address.find({ user: req.user?.userId }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      data: addresses,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const updateAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const updated = await Address.findOneAndUpdate(
      { _id: addressId, user: req.user?.userId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Address not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Address updated successfully.",
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const deleteAddress = async (req, res) => {
  try {
    const { addressId } = req.params;
    const deleted = await Address.findOneAndDelete({
      _id: addressId,
      user: req.user?.userId,
    });

    if (!deleted) {
      return res.status(404).json({ success: false, message: "Address not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Address deleted successfully.",
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
