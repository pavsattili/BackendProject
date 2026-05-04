import Profile from "../models/profileModel.js";

export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ user: req.user?.userId });
    if (!profile) {
      profile = await Profile.create({ user: req.user?.userId });
    }

    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const profile = await Profile.findOneAndUpdate({ user: req.user?.userId }, req.body, {
      new: true,
      runValidators: true,
      upsert: true,
      setDefaultsOnInsert: true,
    });

    return res
      .status(200)
      .json({ success: true, message: "Profile updated successfully.", data: profile });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
