import express from "express";
import cors from "cors";
import axios from "axios";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"],
}));

app.use(express.json({ limit: "50mb" }));

// Serve React build files
app.use(express.static(path.join(__dirname, "dist")));

// Catch-all to serve React index.html
app.get((req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

// Proxy Endpoint
app.all("/api/proxy", async (req, res) => {
  try {
    const { targetUrl, method, headers, body, queryParams } = req.body;

    if (!targetUrl) {
      return res.status(400).json({ error: "targetUrl is required" });
    }

    const url = new URL(targetUrl);
    if (queryParams) {
      Object.entries(queryParams).forEach(([key, value]) => {
        if (value) url.searchParams.append(key, value);
      });
    }

    const response = await axios({
      method: method || "GET",
      url: url.toString(),
      headers: headers || {},
      data: body,
      validateStatus: () => true,
      responseType: "json",
      maxBodyLength: Infinity,
      maxContentLength: Infinity,
    });

    res.status(response.status).json({
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
      data: response.data,
    });
  } catch (error) {
    console.error("Proxy Error:", error.message);
    res.status(500).json({
      status: 500,
      statusText: "Proxy Error",
      data: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Proxy server running on http://localhost:${PORT}`);
});
