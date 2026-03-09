# 🌿 AI-Powered Sustainable Commerce Backend

A production-ready Node.js backend that uses Google Gemini AI to automate product cataloging and B2B proposal generation for sustainable commerce platforms.

Built as part of the Rayeva AI Systems Internship Assignment.

---

## 📦 Modules Built

### Module 1 — AI Auto-Category & Tag Generator
Accepts a product name and description, then uses Gemini AI to automatically assign a category, subcategory, SEO tags, and sustainability filters. The result is saved to MongoDB.

### Module 2 — AI B2B Proposal Generator
Accepts a client name, budget, employee count, and requirements. Gemini AI generates a full B2B proposal including a sustainable product mix, budget breakdown, and environmental impact summary — all within the provided budget.

---

## 🏗️ Architecture Overview

```
ecomart-ai/
├── config/
│   └── db.js                  # MongoDB Atlas connection
├── middlewares/
│   ├── auth.js                # Auth middleware (extendable)
│   └── error.js               # Global error handler
├── models/
│   ├── products.js            # Product schema (Module 1)
│   ├── proposals.js           # Proposal schema (Module 2)
│   └── log.model.js           # AI prompt/response log schema
├── modules/
│   ├── catalog/
│   │   ├── product.ai.js      # Gemini AI call — catalog
│   │   ├── product.controller.js
│   │   └── product.route.js
│   └── proposal/
│       ├── proposal.ai.js     # Gemini AI call — proposal
│       ├── proposal.controller.js
│       └── proposal.route.js
├── .env
└── index.js                   # Entry point
```

### Key Design Principle: Separation of AI and Business Logic

Each module is split into three clear layers:

| Layer | File | Responsibility |
|-------|------|----------------|
| Route | `*.route.js` | Define HTTP endpoints only |
| Controller | `*.controller.js` | Handle request/response, input validation |
| AI | `*.ai.js` | Communicate with Gemini, log prompts |

This means AI logic never touches request/response objects, and controllers never directly call Gemini. Clean, testable, and maintainable.

---

## 🤖 AI Prompt Design

### Module 1 — Categorization Prompt Strategy

The prompt is designed around three principles:

**1. Role Assignment** — Gemini is told it is a "sustainable product categorization assistant" to anchor its responses in the right domain.

**2. Constrained Output** — A predefined list of categories and sustainability filters is provided so Gemini picks from known values rather than inventing arbitrary ones.

**3. Strict JSON Instruction** — The prompt explicitly says "Return ONLY a raw JSON object with no markdown, no backticks, no extra text" and provides the exact schema. This ensures parseable output every time.

```
You are a product categorization assistant.
Given this product, return ONLY a JSON object with no extra text.
Product Name: {productName}
Description: {productDescription}
Return this exact structure: { category, subcategory, tags, sustainability_filters }
```

### Module 2 — Proposal Prompt Strategy

The proposal prompt adds **business rule grounding** on top of the Module 1 approach:

**1. Budget Enforcement** — The prompt explicitly states "Total cost MUST NOT exceed ₹{budget}" twice — once in the rules and once inline — to prevent overspending.

**2. Dynamic Context Injection** — Real values (budget, employeeCount, requirements) are injected directly into the prompt so Gemini reasons with actual numbers.

**3. Quantity Logic** — Gemini is instructed to "calculate quantity based on employee count" so product quantities scale realistically.

```
Client Name: {clientName}
Total Budget: ₹{budget}
Number of Employees: {employeeCount}
Requirements: {requirements}

Rules:
- Total cost MUST NOT exceed ₹{budget}
- Suggest 3-5 eco-friendly products
- Calculate quantity based on employee count
```

### Prompt Logging
Every AI call logs the full prompt and raw response to a `logs` MongoDB collection for auditability and debugging.

---

## 🔌 API Endpoints

### Module 1 — Catalog

#### `POST /api/v1/catalog/categorize`
Categorize a product using AI.

**Request Body:**
```json
{
  "productName": "Bamboo Toothbrush",
  "productDescription": "Eco-friendly toothbrush made from bamboo"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "productName": "Toothbrush",
    "productDescription": "Eco-friendly toothbrush made from bamboo",
    "category": "Beauty & Personal Care",
    "subcategory": "Oral Care",
    "tags": ["bamboo", "eco-friendly", "plastic-free", "sustainable", "toothbrush"],
    "sustainability_filters": ["plastic-free", "biodegradable", "vegan"]
  }
}
```

---

### Module 2 — Proposals

#### `POST /api/v1/proposal`
Generate a B2B proposal using AI.

**Request Body:**
```json
{
  "clientName": "GOOGLE",
  "budget": 50000,
  "employeeCount": 50,
  "requirements": "eco-friendly office supplies"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "clientName": "GreenOffice Ltd",
    "budget": 50000,
    "employeeCount": 50,
    "productMix": [
      { "name": "Recycled Notebooks", "quantity": 50, "unitPrice": 120, "totalPrice": 6000 },
      { "name": "Bamboo Pens", "quantity": 100, "unitPrice": 45, "totalPrice": 4500 }
    ],
    "budgetBreakdown": {
      "totalCost": 10500,
      "remaining": 39500,
      "breakdown": [
        { "category": "Stationery", "amount": 10500, "percentage": 21 }
      ]
    },
    "impactSummary": "This proposal eliminates approximately 2kg of plastic per employee per month..."
  }
}
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Google Gemini API key ([Get one here](https://aistudio.google.com/))

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ecomart-ai.git
cd ecomart-ai

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the root:

```env
PORT=8080
MONGO_URL=mongodb+srv://<user>:<password>@cluster.mongodb.net/ecomart_ai
GEMINI_API_KEY=your_gemini_api_key_here
```

### Run the Server

```bash
# Development
nodemon index.js

# Production
node index.js
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| Node.js + Express | Backend framework |
| MongoDB + Mongoose | Database |
| Google Gemini AI | AI model |
| Zod | Input validation |
| dotenv | Environment config |
| nodemon | Development server |

---

## 📋 Technical Requirements Met

| Requirement | Status |
|-------------|--------|
| Structured JSON outputs | ✅ |
| Prompt + response logging | ✅ |
| Environment-based API key management | ✅ |
| Clear separation of AI and business logic | ✅ |
| Error handling and validation | ✅ |