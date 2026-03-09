const { Router } = require("express");
const { createProposalWithAI } = require("./proposal.controller");


const proposalRouter = Router();


proposalRouter.post("/", createProposalWithAI)


module.exports = { proposalRouter }