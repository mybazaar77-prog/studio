export type Email = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
};

export const emails: Email[] = [
  {
    id: "1",
    name: "Alex Johnson",
    email: "alex.j@example.com",
    avatar: "https://placehold.co/40x40.png",
    subject: "Project Update: Q3 Milestones",
    body: `Hi Team,

Just a quick update on our Q3 milestones. We're currently on track to meet all our targets. The design team has finalized the new UI mockups, and development is proceeding as planned.

Next steps involve user testing, which is scheduled for the first week of August. Please review the attached document for the full timeline.

Best,
Alex`,
    date: "2h ago",
    read: false,
  },
  {
    id: "2",
    name: "Samantha Lee",
    email: "samantha.lee@example.com",
    avatar: "https://placehold.co/40x40.png",
    subject: "Your recent order has shipped!",
    body: `Dear customer,

Great news! Your order #12345 has shipped and is on its way to you. You can track your package using the link below.

[Track Package]

We hope you enjoy your purchase!

Thanks,
The Store Team`,
    date: "1d ago",
    read: false,
  },
  {
    id: "3",
    name: "Tech Weekly",
    email: "newsletter@techweekly.com",
    avatar: "https://placehold.co/40x40.png",
    subject: "The Future of AI in Development",
    body: `In this week's edition of Tech Weekly, we dive deep into the evolving role of AI in software development. From code generation to automated testing, we explore the tools and trends shaping the future.

Also in this issue:
- The rise of quantum computing.
- A new JavaScript framework on the block.
- Top 5 productivity tools for developers.

Read more inside.`,
    date: "3d ago",
    read: true,
  },
  {
    id: "4",
    name: "David Chen",
    email: "david.chen@example.com",
    avatar: "https://placehold.co/40x40.png",
    subject: "Can we reschedule our meeting?",
    body: `Hi there,

Something urgent has come up, and I won't be able to make our meeting scheduled for tomorrow at 10 AM. Would it be possible to reschedule for sometime next week? Please let me know what time works best for you.

Apologies for any inconvenience.

Regards,
David`,
    date: "4d ago",
    read: true,
  },
  {
    id: "5",
    name: "Emily White",
    email: "emily.w@example.com",
    avatar: "https://placehold.co/40x40.png",
    subject: "Re: Your portfolio",
    body: `Hi,

I had a look at your portfolio – it's very impressive! I particularly liked the work you did on the e-commerce platform. The user experience is fantastic.

Would you be open to discussing a potential freelance opportunity with our company? We're looking for a skilled designer to help us with a new project.

Let me know if you're interested.

Best regards,
Emily`,
    date: "1w ago",
    read: true,
  },
  {
    id: "6",
    name: "Cloud Services",
    email: "billing@cloudservices.com",
    avatar: "https://placehold.co/40x40.png",
    subject: "Your invoice for July is here",
    body: `Hello,

Your invoice for the period of July 1st to July 31st is now available. The total amount due is $49.99.

Please log in to your account to view the details and make a payment.

Thank you for using Cloud Services.`,
    date: "2w ago",
    read: true,
  },
];
