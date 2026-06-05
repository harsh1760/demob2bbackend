const express = require("express");
const cors = require("cors");
const authroutes=require('./routes/auth.routes');
const productRoutes = require("./routes/product.routes");
const cartRoutes=require("./routes/cart.routes");
const orderRoutes = require("./routes/order.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authroutes);
app.use("/api/products", productRoutes);
app.use("/api/cart",cartRoutes);
app.use("/api/orders", orderRoutes);

module.exports = app;