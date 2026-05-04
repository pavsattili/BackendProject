const products = [];

export const createProduct = async (req, res) => {
  try {
    const product = {
      id: String(Date.now()),
      ...req.body,
      image: req.file?.originalname || req.body.image || "",
    };
    products.push(product);
    return res.status(201).json({ success: true, message: "Product created.", data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const getProducts = async (_req, res) => {
  try {
    return res.status(200).json({ success: true, data: products });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;
    const product = products.find((item) => item.id === productId);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const index = products.findIndex((item) => item.id === productId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }

    products[index] = { ...products[index], ...req.body };
    const product = products[index];

    return res.status(200).json({ success: true, message: "Product updated.", data: product });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const index = products.findIndex((item) => item.id === productId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Product not found." });
    }
    products.splice(index, 1);

    return res.status(200).json({ success: true, message: "Product deleted." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
