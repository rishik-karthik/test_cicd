import express from "express";
import sum from "./services/sum.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({ message: "Express server is running" });
});

app.get("/health", async (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/sum/:a/:b", (req, res) => {
    const {a, b} = req.params;
    const result = sum(Number(a), Number(b));
    res.json({ result });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
