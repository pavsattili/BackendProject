export const uploadToCloudinary = async (file) => {
  if (!file) {
    throw new Error("Image file is required.");
  }

  // Placeholder helper. Integrate Cloudinary SDK here in production.
  return {
    secure_url: file.path || "",
    public_id: `mock_${Date.now()}`,
  };
};
