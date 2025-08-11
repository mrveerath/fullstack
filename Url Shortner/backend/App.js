import Express from "express";
import { dBConnection } from "./Database.js";
import cors from "cors";
import { Url } from "./UrlSchema.js";
import { generateHashedUrl, isExpired } from "./utils.js";
import validator from "validator";

const port = 4444;
const app = Express();

// Middleware
app.use(Express.json({ limit: "16kb" }));
app.use(cors({ origin: "*", methods: ["GET", "POST"] }));

// Database Connection
dBConnection()
    .then(() => console.log("Database connected successfully."))
    .catch((error) => console.error("Database connection error:", error));

// Start the server
app.listen(port, () => console.log("Server is listening on port:", port));

// Route to check server status
app.get("/mbml", (req, res) => {
    return res.send("Hello! I am the backend.");
});

// Retrieve original URL
app.get("/mbmlsurl/:shortenedUrl", async (req, res) => {
    try {
        const shortenedUrl = decodeURIComponent(req.params.shortenedUrl);
        if (!shortenedUrl) {
            return res.status(400).json({ message: "Shortened URL is required." });
        }

        const existedUrl = await Url.findOne({ shorted_url: shortenedUrl });
        if (!existedUrl) {
            return res.status(404).json({ message: "URL not found." });
        }

        if (isExpired(existedUrl)) {
            existedUrl.is_active = false;
            await existedUrl.save();
            return res.status(410).json({ message: "URL has expired." });
        }

        existedUrl.clicks += 1;
        await existedUrl.save();

        return res.redirect(existedUrl.url);
    } catch (error) {
        console.error("Error retrieving original URL:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
});

// Shorten a URL
app.post("/mbmlsurl/short", async (req, res) => {
    try {
        const { url } = req.body;

        if (!url || !validator.isURL(url)) {
            return res.status(400).json({ message: "Invalid URL provided." });
        }

        const existingUrl = await Url.findOne({ url });
        if (existingUrl) {
            return res.status(409).json({ message: "This URL already exists." });
        }

        const encryptedUrl = generateHashedUrl();
        const newUrl = new Url({
            url,
            shorted_url: encryptedUrl,
            url_expiry: Date.now() + 30 * 24 * 60 * 60 * 1000,
            clicks: 0,
            is_active: true
        });
        await newUrl.save();

        const shortUrl = `http://localhost:${port}/mbmlsurl/${newUrl.shorted_url}`;
        return res.status(201).json({
            message: "URL has been shortened successfully.",
            shortened_url: shortUrl
        });
    } catch (error) {
        console.error("Error shortening URL:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
});
