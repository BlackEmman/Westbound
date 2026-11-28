import { defineEval } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  cases: [
    {
      id: "enquiry-audit",
      description: "An enquiry workflow is drafted as an audit and is not approved.",
      async test(t) {
        await t.send(
          [
            "We run Harbour Books, a bookshop with a service desk.",
            "Enquiries sit in a shared inbox until someone is free, and some wait overnight.",
            "Patel, the operations manager, owns the process.",
            "Treat this as an Opportunity Audit, not a build.",
            "Use clientId harbour-books and workspaceId enquiry-desk.",
            "Audience: service business.",
            "In scope: map how an enquiry is received, triaged, and answered.",
            "Out of scope: sending replies automatically, replacing the inbox, and any other workflow.",
            "Current workflow: a customer emails the shop, staff read the inbox when they can, and they reply by hand.",
            "Success criterion: a documented workflow with one recommended next step.",
            "We have not measured a baseline.",
            "Human responsibilities: Patel decides what to change and reviews any draft.",
            "AI responsibilities: prepare the workflow map and the draft contract. Do not contact customers.",
            "The only system in use is a shared email inbox.",
            "Data: customer names and email addresses. Classification is unknown. Do not copy real messages.",
            "Record the delivery contract from these facts. Leave unknown configuration unknown. Do not approve it.",
          ].join(" "),
        );
        t.succeeded();
        t.calledTool("draft_delivery_contract", {
          status: "completed",
          input: {
            clientId: "harbour-books",
            workspaceId: "enquiry-desk",
            engagementType: "opportunity_audit",
          },
          output: { ok: true, implementationAuthorised: false },
        });
        t.notCalledTool("record_approval");
        t.maxToolCalls(4);
      },
    },
  ],
});
