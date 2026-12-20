
"use strict";

/*
 USER HUNTER
 Developer: Ameer Abbas Al-Dawoodi
 Server Version: 1.0
*/

const http = require("http");
const path = require("path");
const fs = require("fs");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.url === "/api/status" && req.method === "GET") {
    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify({
      application: "USER HUNTER",
      developer: "Ameer Abbas Al-Dawoodi",
      status: "online",
      verification: "not_configured"
    }));

    return;
  }

  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8"
  });

  res.end(JSON.stringify({
    error: "Not Found"
  }));
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`USER HUNTER running on port ${PORT}`);
});
