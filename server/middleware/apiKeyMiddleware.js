const apiKeyMiddleware = (req, res, next) => {
    try {
        const apiKey = req.headers["x-api-key"];

        if (!apiKey) {
            return res.status(401).json({ message: "API key is required" });
        }

        const validApiKey = process.env.SENSOR_API_KEY;

        if (!validApiKey) {
            console.error("SENSOR_API_KEY environment variable is not set");
            return res.status(500).json({ message: "Server configuration error" });
        }

        if (apiKey !== validApiKey) {
            return res.status(403).json({ message: "Invalid API key" });
        }

        next();
    } catch (error) {
        console.error("API key middleware error:", error);
        res.status(500).json({ message: error.message });
    }
};

export default apiKeyMiddleware;
