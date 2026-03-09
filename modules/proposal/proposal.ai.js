const { GoogleGenerativeAI } = require("@google/generative-ai");
const { LogModel } = require("../../models/logs");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

async function generateProposal(clientName, budget, employeeCount, requirements) {
    const prompt = `
    You are a B2B sustainable commerce proposal assistant.
    
    A client wants to purchase eco-friendly products. Generate a detailed proposal.
    
    Client Name: ${clientName}
    Total Budget: ₹${budget}
    Number of Employees: ${employeeCount}
    Requirements: ${requirements}
    
    Rules:
    - Total cost of all products MUST NOT exceed the budget of ₹${budget}
    - Suggest 3 to 5 eco-friendly products suitable for the requirements
    - Calculate quantity based on employee count
    - Each product must have a realistic unit price in INR
    - Write a short impactSummary explaining the environmental benefit
    
    Return ONLY a raw JSON object with no markdown, no backticks, no extra text.
    
    Return this exact structure:
    {
      "productMix": [
        {
          "name": "product name",
          "quantity": 0,
          "unitPrice": 0,
          "totalPrice": 0
        }
      ],
      "budgetBreakdown": {
        "totalCost": 0,
        "remaining": 0,
        "breakdown": [
          {
            "category": "category name",
            "amount": 0,
            "percentage": 0
          }
        ]
      },
      "impactSummary": "string explaining environmental impact"
    }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    const cleaned = text.replace(/```json|```/g, '').trim();

    await LogModel.create({
        module: "proposal",
        prompt: prompt,
        response: cleaned
    });

    return JSON.parse(cleaned);
}

module.exports = { generateProposal };