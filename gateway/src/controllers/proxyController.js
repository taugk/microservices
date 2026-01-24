const axios = require("axios");
const config = require("../config");

exports.forward = (serviceUrl) => {
  return async (req, res) => {
    try {
      const baseUrl = (serviceUrl || "").replace(/\/$/, "");
      const targetPath = (req.url || "").replace("/api", "");
      const targetUrl = `${baseUrl}${targetPath}`;

      const headers = { ...req.headers };
      delete headers["host"];
      delete headers["content-length"];

      const response = await axios({
        method: req.method,
        url: targetUrl,
        data: req.method !== "GET" ? req.body : undefined,
        headers: {
          ...headers,
          "X-INTERNAL-KEY": config.gatewaySecret,
          "X-USER-ID": req.user?.user_id || "",
          "X-USER-ROLE": req.user?.role || "",
          "X-USER-EMAIL": req.user?.email || "",
        },
        timeout: 10000,
      });

      res.status(response.status).json(response.data);
    } catch (error) {
      res
        .status(error.response?.status || 500)
        .json(
          error.response?.data || { error: "Service tidak dapat dijangkau" },
        );
    }
  };
};
