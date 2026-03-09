const { z } = require("zod");
const { ProposalModel } = require("../../models/proposals");
const { generateProposal } = require("./proposal.ai");


async function createProposalWithAI(req, res) {
    const { clientName, budget, employeeCount, requirements } = req.body;
    const proposalSchema = z.object({
        clientName: z.string().min(5).max(20),
        budget: z.number().min(5000),
        requirements: z.string().min(8).max(30),
        employeeCount: z.number()
    })

    const isvalidate = proposalSchema.safeParse(req.body);

    if (!isvalidate.success) {
        return res.status(400).json({
            msg: isvalidate.error.message,
        })
    }

    try {
        let result = await generateProposal(clientName, budget, employeeCount, requirements);

        const proposal = await ProposalModel.create({
            clientName,
            budget,
            requirements,
            employeeCount,
            productMix: result.productMix,
            budgetBreakdown: result.budgetBreakdown,
            impactSummary: result.impactSummary
        })

        console.log(proposal)

        res.json({
            success: true,
            proposal
        });

    } catch (err) {
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
}




module.exports = { createProposalWithAI }