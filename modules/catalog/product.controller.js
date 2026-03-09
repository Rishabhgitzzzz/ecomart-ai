const { ProductModel } = require("../../models/products");
const { getProductCategory } = require("./product.ai");
const { z } = require("zod");

async function categorizeProduct(req, res) {
    const { productName, productDescription } = req.body

    const productSchema = z.object({
        productName: z.string().min(3).max(20),
        productDescription: z.string().min(3).max(30)
    })

    const isvalidate = productSchema.safeParse({ productName, productDescription });

    if (!isvalidate.success) {
        return res.status(400).json({
            msg: isvalidate.error.message,
        })
    }

    try {
        const result = await getProductCategory(productName, productDescription);

        const product = await ProductModel.create({
            productName,
            productDescription,
            category: result.category,
            subcategory: result.subcategory,
            tags: result.tags,
            sustainability_filters: result.sustainability_filters
        });
        console.log(product);

        res.json({
            success: true,
            product
        });
    } catch (err) {
        res.status(500).json({
            success: false, error: err.message
        });
    }

}

module.exports = { categorizeProduct };