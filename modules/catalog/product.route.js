const { Router } = require("express");
const { categorizeProduct } = require("./product.controller");

const productRouter = Router();

productRouter.post("/categorize", categorizeProduct);


module.exports = { productRouter };