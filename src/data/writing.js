export const writing = [
  {
    path: "/case-studies/invitease/",
    product: "Invitease",
    title: "Invitease: one invitation, several guests",
    intro: "A couple sends one WhatsApp invitation to a family of four. Three people plan to attend. What should the host see?",
    sections: [
      ["Counting people and replies separately", "I built Invitease so a host can address an invitation to a family and still plan for individual guests. In this example, the dashboard needs to account for one reply and three seats. Counting replies alone would leave the host two seats short."],
      ["What a spreadsheet can tell us", "A guest list might have a name, a phone number and an invited count. That count describes the invitation. It says nothing about who has agreed to come. I keep imported invitations pending until the guest responds.", "When a host leaves all the count fields blank, Invitease treats the row as a family invitation. The family can enter its own headcount. This lets the host start with the information they actually have."],
      ["Following up on WhatsApp", "A personal link takes the family to their invitation and RSVP form. Once they reply, the host can leave them out of the next RSVP reminder. Guests who confirmed can still receive a reminder about the event itself."],
    ],
  },
  {
    path: "/case-studies/quotelypro/",
    product: "QuotelyPro",
    title: "QuotelyPro: from a client quote to a paid invoice",
    intro: "I built QuotelyPro for freelancers and small teams who agree on a price in one conversation and collect payment in another.",
    sections: [
      ["The handoff between documents", "Consider a designer quoting a client for a website. The client wants a PDF to review with a partner. A week later, the designer needs to send an invoice and keep track of what the client owes. Searching a chat for the latest document gets harder with every new project."],
      ["Keeping the client in view", "I put client management, quotations, invoices and payment tracking in the same product. A quote records the proposed work and price. An invoice gives the client a request for payment. Keeping those documents distinct helps the designer separate potential work from money due."],
      ["Sharing without losing the record", "The designer can share a document through WhatsApp or email, or send a PDF. The client can use a familiar channel, while the designer can return to QuotelyPro to track payment. A sent invoice and a paid invoice are two different milestones."],
    ],
  },
  {
    path: "/writing/whatsapp-delivery-and-rsvps/",
    title: "Why a WhatsApp read receipt can’t answer an RSVP",
    intro: "A guest can read an invitation on Monday, decline on Tuesday and still receive a delayed delivery update on Wednesday. Which status should appear in the host’s dashboard?",
    sections: [
      ["Ask two questions", "At Invitease, I care about whether a message reached a phone and whether a guest plans to attend. A single status field makes those questions compete. If the last update wins, a delayed delivery receipt can erase a decline."],
      ["Give each event the right owner", "I treat delivery as a property of a message and attendance as a property of the invited party. An invitation and a reminder have different message IDs, even when both point to the same RSVP. A reply belongs to the party regardless of which link the guest opened."],
      ["Test the order you least expect", "Start with a pending RSVP. Record a decline, then replay the original message’s delivery and read updates twice. The guest should still be marked declined, contribute zero attendees and stay off the RSVP reminder list.", "Then change the reply to attending with two guests. The headcount should become two, even if no new WhatsApp event arrives. That test catches an accidental dependency in the other direction."],
    ],
  },
  {
    path: "/writing/spa-soft-404/",
    title: "Finding soft 404s in a React single-page app",
    intro: "A missing URL can show a convincing error page while the server reports success. I check the first HTTP response before I start debugging the React router.",
    sections: [
      ["Compare two direct requests", "Start with a published page and a made-up URL on the same domain. Open each in a fresh browser tab with the Network panel recording. Select the document request and compare the final status codes and HTML responses.", "If both requests return 200 with the same empty app shell, the hosting fallback deserves a closer look. React can render a missing-page message later, but it cannot change the status of a response the browser already received."],
      ["Decide which routes exist", "For a small portfolio, I generate a separate HTML file for each published article and case study. The host can serve those files directly and return 404 for an unknown path. For a dynamic route, the server or edge handler needs enough information to decide whether the record exists."],
      ["Repeat the test after deployment", "Request a published article, a nonexistent article and a missing JavaScript file. Expect HTML and a 200 for the published article, then a 404 for each missing resource. Finally, reload the valid article with JavaScript disabled and check that its headline and body are readable."],
    ],
  },
];
