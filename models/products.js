const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;


const productSchema = new Schema({
    productName: {
        type: String,
        require: true
    },
    productDescription: {
        type: String,
        require: true
    },
    category: String,
    subcategory: String,
    tags: [String],
    sustainability_filters: [String],
})

const ProductModel = mongoose.model("product", productSchema);

module.exports = { ProductModel };