import express from "express";
import productRouter from "./routes/product.routes.js";
import categoryRouter from "./routes/category.routes.js";
import authRouter from "./routes/auth.routes.js";

import "./config/db.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    mensaje: "Saludo de la API",
    data: [],
    errors: [],
  })
})

app.use("/products", productRouter);
app.use("/categories", categoryRouter);
app.use("/auth", authRouter);

export default app;