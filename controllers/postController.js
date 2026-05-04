const posts = [];

export const createPost = async (req, res) => {
  try {
    const post = { id: String(Date.now()), ...req.body, author: req.user?.userId };
    posts.push(post);
    return res.status(201).json({ success: true, message: "Post created.", data: post });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const getPosts = async (_req, res) => {
  try {
    return res.status(200).json({ success: true, data: posts });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const getPostById = async (req, res) => {
  try {
    const { postId } = req.params;
    const post = posts.find((item) => item.id === postId);

    if (!post) {
      return res.status(404).json({ success: false, message: "Post not found." });
    }

    return res.status(200).json({ success: true, data: post });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const updatePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const index = posts.findIndex((item) => item.id === postId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Post not found." });
    }
    posts[index] = { ...posts[index], ...req.body };
    const updated = posts[index];

    return res.status(200).json({ success: true, message: "Post updated.", data: updated });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};

export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params;
    const index = posts.findIndex((item) => item.id === postId);
    if (index === -1) {
      return res.status(404).json({ success: false, message: "Post not found." });
    }
    posts.splice(index, 1);

    return res.status(200).json({ success: true, message: "Post deleted." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error." });
  }
};
