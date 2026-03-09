const { GoogleGenerativeAI } = require("@google/generative-ai");
const { LogModel } = require("../../models/logs");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });


async function getProductCategory(productName, productDescription) {
  const prompt = `
    You are a product categorization assistant.
    
    Given this product, return ONLY a JSON object with no extra text.
    
    Product Name: ${productName}
    Description: ${productDescription}
    
    Return this exact structure:
    {
      "category": "string",
      "subcategory": "string",
      "tags": ["tag1", "tag2", "tag3"],
      "sustainability_filters": ["filter1", "filter2"]
    }
  `;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const cleaned = text.replace(/```json|```/g, '').trim();

  await LogModel.create({
    module: "product",
    prompt: prompt,
    response: cleaned
  });

  return JSON.parse(cleaned);
}

module.exports = { getProductCategory };