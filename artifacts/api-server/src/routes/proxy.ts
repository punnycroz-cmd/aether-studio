import { Router, type Request, type Response } from "express";
import { logger } from "../lib/logger";

const BACKEND = "https://f70cef08-b1c6-4363-88e3-774e02123f6e-00-1btn7n40xrnba.kirk.replit.dev";

const router = Router();

// Express 5 / path-to-regexp v8 uses {*path} for wildcard capture
router.all("/proxy{/*path}", async (req: Request, res: Response) => {
  const params = req.params as Record<string, string | string[] | undefined>;
  const subPath = Array.isArray(params.path)
    ? params.path.join("/")
    : (params.path ?? "").replace(/^\//, "");

  const query = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
  const targetUrl = `${BACKEND}/${subPath}${query}`;

  logger.info({ method: req.method, target: targetUrl }, "proxy →");

  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (req.headers.cookie) {
      headers["Cookie"] = req.headers.cookie as string;
    }

    const fetchOpts: RequestInit = {
      method: req.method,
      headers,
    };

    if (req.method !== "GET" && req.method !== "HEAD") {
      fetchOpts.body = JSON.stringify(req.body);
    }

    const upstream = await fetch(targetUrl, fetchOpts);

    const setCookie = upstream.headers.get("set-cookie");
    if (setCookie) {
      res.setHeader("Set-Cookie", setCookie);
    }

    const text = await upstream.text();
    res.status(upstream.status);
    res.setHeader("Content-Type", "application/json");
    res.send(text);
  } catch (err) {
    logger.error({ err, target: targetUrl }, "proxy error");
    res.status(502).json({ detail: "Backend unreachable" });
  }
});

export default router;
