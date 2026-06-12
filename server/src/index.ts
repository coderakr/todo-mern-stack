import express from "express";

import "dotenv/config";

const app = express();
const PORT = process.env.PORT || 30001;

app.get("/", (_req, res) => {
  res.send("hello from server...");
});

app.listen(PORT, () => {
  console.log(`app is listening on port ${PORT}`);
});
