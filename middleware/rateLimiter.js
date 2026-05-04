const requests = new Map();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 100;

const rateLimiter = (req, res, next) => {
  const key = req.ip || "unknown";
  const now = Date.now();
  const data = requests.get(key) || { count: 0, start: now };

  if (now - data.start > WINDOW_MS) {
    requests.set(key, { count: 1, start: now });
    return next();
  }

  data.count += 1;
  requests.set(key, data);

  if (data.count > MAX_REQUESTS) {
    return res.status(429).json({
      success: false,
      message: "Too many requests. Please try again later.",
    });
  }

  next();
};

export default rateLimiter;
