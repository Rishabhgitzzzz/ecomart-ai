require('dotenv').config();
const express = require("express");
const app = express();
const { db } = require("./config/db.js");
const { productRouter } = require('./modules/catalog/product.route.js');
const { proposalRouter } = require('./modules/proposal/proposal.route.js');



app.use(express.json());

const port = process.env.PORT;

db();

app.use("/api/v1/catalog", productRouter);
app.use("/api/v1/proposal", proposalRouter);



app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});






















// app.get('/data/:prompt', async (req, res) => {

//     const prompt = req.params.prompt;
//     const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
//     const result = await model.generateContent(prompt);
//     const response = result.response.text();
//     console.log(response);
//     res.json({
//         prompt,
//         response
//     })

// })