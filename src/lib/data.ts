export type Email = {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  date: string;
  read: boolean;
  avatar: string;
};

export const emails: Email[] = [
  {
    id: '1',
    name: 'Olivia Davis',
    email: 'olivia.davis@example.com',
    subject: 'Meeting Tomorrow',
    body: `Hi team,

Reminder that we have a meeting tomorrow at 10am to discuss Q3 results. Please come prepared.

Thanks,
Olivia`,
    date: '2 hours ago',
    read: false,
    avatar: 'https://placehold.co/32x32.png',
  },
  {
    id: '2',
    name: 'Ethan Miller',
    email: 'ethan.miller@example.com',
    subject: 'Project Update',
    body: `Hello all,

Just a quick update on the project. We are on track to meet the deadline. I'll share a more detailed report by EOD.

Cheers,
Ethan`,
    date: '1 day ago',
    read: true,
    avatar: 'https://placehold.co/32x32.png',
  },
  {
    id: '3',
    name: 'Sophia Williams',
    email: 'sophia.williams@example.com',
    subject: 'Your recent order',
    body: `Dear Sophia,

Thank you for your recent order. It has been shipped and should arrive within 3-5 business days.

Best,
The Team`,
    date: '1 day ago',
    read: true,
    avatar: 'https://placehold.co/32x32.png',
  },
  {
    id: '4',
    name: 'Liam Brown',
    email: 'liam.brown@example.com',
    subject: 'Holiday Schedule',
    body: `Hi everyone,

Please note that the office will be closed on Monday for the public holiday. Enjoy your long weekend!

Regards,
Liam`,
    date: '2 days ago',
    read: true,
avatar: 'https://placehold.co/32x32.png',
  },
];
