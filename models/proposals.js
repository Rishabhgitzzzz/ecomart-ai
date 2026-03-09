const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Types.ObjectId;


const proposalSchema = new Schema({
    clientName: {
        type: String,
        require: true
    },
    budget: {
        type: Number,
        require: true
    },
    employeeCount: {
        type: Number,
        require: true
    },
    requirements: {
        type: String,
        require: true
    },
    productMix: [{
        name: String,
        quantity: Number,
        unitPrice: Number,
        totalPrice: Number
    }],
    budgetBreakdown: {
        totalCost: Number,
        remaining: Number,
        breakdown: [{
            category: String,
            amount: Number,
            percentage: Number
        }]
    },
    impactSummary: { type: String },

})

const ProposalModel = mongoose.model("proposal", proposalSchema);
module.exports = { ProposalModel };