export const PASSING_SCORE = 75;
export const EXAM_DURATION_MINUTES = 90;
export const PASSING_BONUS = 50;

export const statusSteps = [
  ['pending_review', 'Application submitted'],
  ['accepted', 'Admin accepted'],
  ['onboarding', 'Study material unlocked'],
  ['testing', 'Final exam'],
  ['active_salesman', 'Dashboard unlocked']
];

export const onboardingSections = [
  {
    id: 'company-foundation',
    title: 'Company Foundation',
    body: 'RE IMAGE was founded by Rahjay Lugg. Ahmad Faraj is the technical director. The first client was John from Car Craf. RE IMAGE is most prominent in Hartford and focuses on helping local and remote businesses become more efficient, more marketable, and better positioned to acquire customers.'
  },
  {
    id: 'mission-and-positioning',
    title: 'Mission And Positioning',
    body: 'The goal of RE IMAGE is to assist clients in becoming more efficient and marketable so they can acquire more customers. Sales representatives should explain RE IMAGE as a practical business systems partner, not just a marketing agency or a website vendor.'
  },
  {
    id: 'technical-services',
    title: 'Technical Services',
    body: 'RE IMAGE technical services include Python desktop software, websites and portals, inventory tracking, admin portals, client portals, AI automation, QR systems, invoice systems, booking workflows, and custom business software. The sale starts by diagnosing the client workflow problem.'
  },
  {
    id: 'marketing-services',
    title: 'Marketing Services',
    body: 'RE IMAGE marketing services include social media management, networking with other businesses, video and photo shoots, and Google Ads campaign setup. Marketing should be sold as part of a system that improves attention, trust, follow-up, and conversion.'
  },
  {
    id: 'websites-and-proof',
    title: 'Websites And Proof',
    body: 'If a client asks to see our work, send them to the Our Work page on the RE IMAGE website. The Our Work page is the proof resource for websites, portals, dashboards, SEO, booking systems, payment flows, and client/admin systems.'
  },
  {
    id: 'admin-portals',
    title: 'Why We Build Admin Portals',
    body: 'RE IMAGE sells and builds admin portals so clients can track orders, customers, revenue, inventory, project status, requests, leads, invoices, and internal work. Admin portals reduce confusion and make the business easier to manage.'
  },
  {
    id: 'client-portals',
    title: 'Client Portals',
    body: 'Client portals help customers submit service requests, track status, message the business, and keep important project details in one place. They improve professionalism and reduce scattered communication.'
  },
  {
    id: 'qr-systems',
    title: 'QR Systems',
    body: 'RE IMAGE generates QR codes ourselves. Sales representatives must collect the destination URL, purpose, preferred label, due date, and notes. Never tell a client that QR codes come from a third-party vendor.'
  },
  {
    id: 'automation-and-ai',
    title: 'AI Automation And Receptionists',
    body: 'AI receptionists and automations help businesses respond faster, capture leads, answer common questions, route requests, reduce missed opportunities, and follow up consistently. Never promise custom automation scope without admin approval.'
  },
  {
    id: 'funding-and-growth-packages',
    title: 'Funding And Growth Packages',
    body: 'RE IMAGE offers growth systems that can include websites, weekly content, AI receptionist support, automation, business funding guidance, and ongoing optimization. Sell the business outcome first: better trust, cleaner operations, stronger follow-up, and more customer acquisition.'
  },
  {
    id: 'invoice-and-booking',
    title: 'Invoice And Booking Workflows',
    body: 'Invoice and booking systems help clients collect customer information, take payments, schedule work, document service requests, and reduce manual back-and-forth. Sales representatives should collect exact details before submitting admin requests.'
  },
  {
    id: 'objection-handling',
    title: 'Objection Handling',
    body: 'For price objections, return to lost leads, wasted time, missed follow-up, weak trust, and operational drag. For timing objections, offer a clear next step. For proof objections, show the Our Work page. For custom requests, gather details and ask admin.'
  },
  {
    id: 'sales-ethics',
    title: 'Sales Ethics',
    body: 'Do not promise guaranteed results, fake discounts, fake deadlines, custom scope, financing terms, delivery dates, ad performance, or integrations without admin approval. Protect the brand by being honest and precise.'
  },
  {
    id: 'lead-notes',
    title: 'Lead Notes And Follow-Up',
    body: 'Good lead notes include pain points, decision maker, budget signals, service interest, current workflow, objection, next action, timeline, and follow-up date. Admin can read notes, so they must be professional and useful.'
  },
  {
    id: 'commission-and-exam',
    title: 'Commission, Exam, And Bonus',
    body: `The standard commission rate shown to sales representatives is 20 percent unless admin marks a different approved rate. The final exam has a ${PASSING_SCORE}% passing score. Passing the exam unlocks the dashboard and earns a $${PASSING_BONUS} passing bonus.`
  }
];

export const resourceFiles = [
  ['Full Sales Playbook', '/REIMAGE_Full_Sales_Playbook.pdf'],
  ['Lead Sources Playbook', '/REIMAGE_Lead_Sources_Playbook.pdf'],
  ['Master Onboarding Book', '/REIMAGE_Master_Onboarding_Book_Expanded.pdf'],
  ['Onboarding Test', '/REIMAGE_Onboarding_Test.pdf'],
  ['Sales Poster', '/REIMAGE_Sales_Poster.pdf'],
  ['Sales Study Guide', '/REIMAGE_Sales_Study_Guide.pdf']
];

export const resourceTasks = resourceFiles.map(([title, href]) => ({
  id: `resource-${href.replace(/[^a-z0-9]/gi, '-').replace(/^-+|-+$/g, '').toLowerCase()}`,
  title,
  href,
  body: 'Open and review this official RE IMAGE training resource before starting the exam.'
}));

export const requiredStudyItems = [
  ...onboardingSections.map(section => ({ ...section, type: 'study' })),
  ...resourceTasks.map(resource => ({ ...resource, type: 'resource' }))
];

export const testQuestions = [
  {
    id: 'q1',
    question: 'A prospect asks who founded RE IMAGE. What should you answer?',
    options: ['Rahjay Lugg', 'Ahmad Faraj', 'John from Car Craf', 'The sales team'],
    answer: 'Rahjay Lugg'
  },
  {
    id: 'q2',
    question: 'Who is the technical director of RE IMAGE?',
    options: ['Ahmad Faraj', 'Rahjay Lugg', 'John from Car Craf', 'The client portal manager'],
    answer: 'Ahmad Faraj'
  },
  {
    id: 'q3',
    question: 'Who was RE IMAGE first client?',
    options: ['John from Car Craf', 'A Hartford restaurant', 'A national software company', 'A Google Ads client'],
    answer: 'John from Car Craf'
  },
  {
    id: 'q4',
    question: 'Which city is RE IMAGE most prominent in?',
    options: ['Hartford', 'New York', 'Boston', 'Miami'],
    answer: 'Hartford'
  },
  {
    id: 'q5',
    question: 'What is the clearest goal of RE IMAGE?',
    options: ['To help clients become more efficient and marketable so they can acquire more customers', 'To sell logos only', 'To guarantee every client immediate revenue', 'To replace every employee with software'],
    answer: 'To help clients become more efficient and marketable so they can acquire more customers'
  },
  {
    id: 'q6',
    question: 'Where does RE IMAGE get QR codes?',
    options: ['We generate them ourselves', 'We buy them from a vendor', 'The client must bring their own QR code', 'Google Ads creates them automatically'],
    answer: 'We generate them ourselves'
  },
  {
    id: 'q7',
    question: 'Which list best describes RE IMAGE technical services?',
    options: ['Python desktop software, websites and portals, inventory tracking, admin portals, and AI automation', 'Only logos and flyers', 'Only payroll and tax filing', 'Only photography and reels'],
    answer: 'Python desktop software, websites and portals, inventory tracking, admin portals, and AI automation'
  },
  {
    id: 'q8',
    question: 'Which list best describes RE IMAGE marketing services?',
    options: ['Social media management, networking, video/photo shoots, and Google Ads campaign setup', 'Only cold calling', 'Only newspaper ads', 'Only printing business cards'],
    answer: 'Social media management, networking, video/photo shoots, and Google Ads campaign setup'
  },
  {
    id: 'q9',
    question: 'A prospect asks to see RE IMAGE work before booking a call. What should you do?',
    options: ['Send them to the Our Work page on the website', 'Make up a private client story', 'Tell them there is no proof available', 'Send the internal admin portal login'],
    answer: 'Send them to the Our Work page on the website'
  },
  {
    id: 'q10',
    question: 'Why does RE IMAGE build admin portals for clients?',
    options: ['So they can track orders, customers, revenue, inventory, and operations', 'So salesmen can see admin-only data', 'So clients never need customers', 'So every website looks the same'],
    answer: 'So they can track orders, customers, revenue, inventory, and operations'
  },
  {
    id: 'q11',
    question: 'A business owner says, "I already have Instagram, I do not need a website." What is the best response?',
    options: ['Explain that a website creates a trusted home base for proof, services, lead capture, and conversion beyond social media', 'Agree and end the conversation', 'Promise a website will guarantee sales overnight', 'Tell them Instagram is useless'],
    answer: 'Explain that a website creates a trusted home base for proof, services, lead capture, and conversion beyond social media'
  },
  {
    id: 'q12',
    question: 'A client wants inventory tracking and customer records in one place. Which offer direction fits best?',
    options: ['A custom admin portal or business system', 'Only a photo shoot', 'Only a QR code', 'Only a sales poster'],
    answer: 'A custom admin portal or business system'
  },
  {
    id: 'q13',
    question: 'A restaurant misses calls during rush hours. Which RE IMAGE service should you discuss first?',
    options: ['AI receptionist or automated intake workflow', 'Python desktop software only', 'A private internal commission tracker', 'A logo redraw only'],
    answer: 'AI receptionist or automated intake workflow'
  },
  {
    id: 'q14',
    question: 'A client asks for a custom automation you have never seen before. What should you do?',
    options: ['Collect details and tell them admin/technical approval is required before promising scope or price', 'Promise it immediately', 'Invent a delivery date', 'Quote the lowest price to close fast'],
    answer: 'Collect details and tell them admin/technical approval is required before promising scope or price'
  },
  {
    id: 'q15',
    question: 'Which information belongs in a strong lead note?',
    options: ['Pain point, decision maker, service interest, objection, next action, timeline, and follow-up date', 'Only the business name', 'Private jokes and guesses', 'Nothing after the call'],
    answer: 'Pain point, decision maker, service interest, objection, next action, timeline, and follow-up date'
  },
  {
    id: 'q16',
    question: 'A client says, "That price is high." Which response is best?',
    options: ['Reframe around missed leads, wasted time, trust, follow-up, and business value', 'Argue with them', 'Offer an unapproved discount', 'Say the price is random'],
    answer: 'Reframe around missed leads, wasted time, trust, follow-up, and business value'
  },
  {
    id: 'q17',
    question: 'What should you never promise without admin approval?',
    options: ['Custom scope, discounts, timelines, financing terms, guaranteed results, or special integrations', 'A follow-up call', 'That the Our Work page exists', 'That RE IMAGE is in Hartford'],
    answer: 'Custom scope, discounts, timelines, financing terms, guaranteed results, or special integrations'
  },
  {
    id: 'q18',
    question: 'A client wants QR codes for table signs, flyers, and invoices. What details should you collect?',
    options: ['Destination URL, purpose, preferred label, due date, and notes', 'Only favorite color', 'Only phone number', 'Only business name'],
    answer: 'Destination URL, purpose, preferred label, due date, and notes'
  },
  {
    id: 'q19',
    question: 'What is the standard commission rate shown to sales representatives?',
    options: ['20 percent', '5 percent', '10 percent', '50 percent'],
    answer: '20 percent'
  },
  {
    id: 'q20',
    question: 'What score is required to pass the final exam?',
    options: ['75 percent', '50 percent', '85 percent', '100 percent'],
    answer: '75 percent'
  },
  {
    id: 'q21',
    question: 'What does passing the exam unlock and earn?',
    options: ['Dashboard access and a $50 passing bonus', 'A guaranteed client', 'Admin-only revenue data', 'Unlimited discounts'],
    answer: 'Dashboard access and a $50 passing bonus'
  },
  {
    id: 'q22',
    question: 'When should a salesman unlock the dashboard?',
    options: ['After admin acceptance, completion of all study/resources, and passing the exam', 'Immediately after signup', 'After reading one note', 'Before admin accepts the application'],
    answer: 'After admin acceptance, completion of all study/resources, and passing the exam'
  },
  {
    id: 'q23',
    question: 'A prospect says, "I just need more customers." What is the best discovery question?',
    options: ['Where are leads currently coming from, and where do they get lost after first contact?', 'What is your favorite color?', 'Can you pay today no matter what?', 'Do you want the cheapest package?'],
    answer: 'Where are leads currently coming from, and where do they get lost after first contact?'
  },
  {
    id: 'q24',
    question: 'A client has scattered messages across texts, DMs, and email. Which value should you emphasize?',
    options: ['A portal/intake system can centralize requests and reduce missed follow-up', 'They should ignore DMs', 'Only Google Ads can fix it', 'They need no system'],
    answer: 'A portal/intake system can centralize requests and reduce missed follow-up'
  },
  {
    id: 'q25',
    question: 'A client asks whether RE IMAGE can guarantee a specific amount of revenue. What should you say?',
    options: ['No guaranteed results; we build systems that improve presence, efficiency, lead capture, and follow-up', 'Yes, guarantee any number they want', 'Only if they pay in cash', 'Revenue is never discussed'],
    answer: 'No guaranteed results; we build systems that improve presence, efficiency, lead capture, and follow-up'
  },
  {
    id: 'q26',
    question: 'Which service connects most directly to setting up campaigns for paid search traffic?',
    options: ['Google Ads campaign setup', 'QR code generation only', 'Internal commission tracking', 'Password reset support'],
    answer: 'Google Ads campaign setup'
  },
  {
    id: 'q27',
    question: 'A contractor needs before/after content, regular posts, and a stronger local image. Which offer fits?',
    options: ['Social media management with video/photo shoots and a growth system', 'Only an internal admin note', 'Only a private exam retake', 'Only a QR code with no destination'],
    answer: 'Social media management with video/photo shoots and a growth system'
  },
  {
    id: 'q28',
    question: 'Why should salesmen avoid pressure tactics?',
    options: ['RE IMAGE protects trust by clarifying, educating, and moving to honest next commitments', 'Pressure tactics always work', 'Admin cannot read notes', 'Clients do not care about trust'],
    answer: 'RE IMAGE protects trust by clarifying, educating, and moving to honest next commitments'
  },
  {
    id: 'q29',
    question: 'A prospect says, "Send me info." What is the strongest next move?',
    options: ['Send relevant proof/resources and set a specific follow-up time', 'Send nothing and hope they call', 'Ask for a password', 'Mark the deal closed won'],
    answer: 'Send relevant proof/resources and set a specific follow-up time'
  },
  {
    id: 'q30',
    question: 'What should an invoice request include?',
    options: ['Client contact, service/package, price, deposit terms, due date, notes, and special terms', 'Only client first name', 'Only a QR label', 'Only salesman commission'],
    answer: 'Client contact, service/package, price, deposit terms, due date, notes, and special terms'
  },
  {
    id: 'q31',
    question: 'A business owner wants customers to submit requests and track status without constant texting. What should you recommend?',
    options: ['A client portal or request workflow', 'Only a flyer', 'Only a one-time phone call', 'A private sales test'],
    answer: 'A client portal or request workflow'
  },
  {
    id: 'q32',
    question: 'Which phrase best positions RE IMAGE?',
    options: ['A business systems studio that combines websites, portals, automations, marketing, and operational workflows', 'A random posting page', 'A guaranteed sales machine', 'Only a print shop'],
    answer: 'A business systems studio that combines websites, portals, automations, marketing, and operational workflows'
  },
  {
    id: 'q33',
    question: 'A client asks for a cheaper competitor comparison. What should you focus on?',
    options: ['Scope, workflow value, proof, ongoing support, and what problem each option actually solves', 'Insult the competitor', 'Cut price without approval', 'Tell them not to compare'],
    answer: 'Scope, workflow value, proof, ongoing support, and what problem each option actually solves'
  },
  {
    id: 'q34',
    question: 'What is the best reason to ask about current follow-up process?',
    options: ['To find where leads are lost and where automation or portals can create value', 'To waste time', 'To avoid selling systems', 'To promise guaranteed ad results'],
    answer: 'To find where leads are lost and where automation or portals can create value'
  },
  {
    id: 'q35',
    question: 'A lead says, "We are too busy to set up anything new." What response fits RE IMAGE sales?',
    options: ['Explain that the right system is built to reduce repetitive work, then propose a simple first step', 'Tell them to call back next year only', 'Promise setup takes one minute', 'Argue that being busy is bad'],
    answer: 'Explain that the right system is built to reduce repetitive work, then propose a simple first step'
  },
  {
    id: 'q36',
    question: 'Which data should salesmen protect from unauthorized sharing?',
    options: ['Admin-only sales data, client data, internal notes, and portal access', 'The public Our Work page', 'The company city', 'The founder name'],
    answer: 'Admin-only sales data, client data, internal notes, and portal access'
  },
  {
    id: 'q37',
    question: 'A client asks for inventory tracking, invoices, and customer records. Which discovery path is best?',
    options: ['Map their current workflow, users, data, reports, pain points, and approval needs before quoting', 'Quote instantly without details', 'Say RE IMAGE only does social media', 'Send the exam questions'],
    answer: 'Map their current workflow, users, data, reports, pain points, and approval needs before quoting'
  },
  {
    id: 'q38',
    question: 'A prospect asks, "What makes an admin portal valuable?" Which answer is strongest?',
    options: ['It turns scattered operations into trackable orders, customers, revenue, inventory, and tasks', 'It is only decorative', 'It replaces every business decision', 'It is useful only for RE IMAGE'],
    answer: 'It turns scattered operations into trackable orders, customers, revenue, inventory, and tasks'
  },
  {
    id: 'q39',
    question: 'Which prospect is the strongest fit for RE IMAGE?',
    options: ['A business losing leads, managing work manually, needing proof, follow-up, or cleaner systems', 'A business refusing any online presence or process discussion', 'Someone asking for free work only', 'A person with no business need'],
    answer: 'A business losing leads, managing work manually, needing proof, follow-up, or cleaner systems'
  },
  {
    id: 'q40',
    question: 'A client asks if the salesman can approve financing terms. What should the salesman do?',
    options: ['Tell them financing or funding terms require admin approval and collect details', 'Approve terms personally', 'Invent a payment plan', 'Ignore the question'],
    answer: 'Tell them financing or funding terms require admin approval and collect details'
  },
  {
    id: 'q41',
    question: 'What should a salesman do after a serious discovery call?',
    options: ['Enter professional notes, set follow-up, and submit any needed admin request with complete details', 'Do nothing until the client calls again', 'Delete objections', 'Mark the lead active without approval'],
    answer: 'Enter professional notes, set follow-up, and submit any needed admin request with complete details'
  },
  {
    id: 'q42',
    question: 'A prospect wants both marketing and operations help. Which framing is best?',
    options: ['RE IMAGE can improve marketability while also building systems that capture, manage, and follow up with customers', 'Marketing and operations cannot work together', 'Only ads matter', 'Only portals matter'],
    answer: 'RE IMAGE can improve marketability while also building systems that capture, manage, and follow up with customers'
  },
  {
    id: 'q43',
    question: 'Which statement about Google Ads is safest and most accurate?',
    options: ['RE IMAGE can set up campaigns, but ad performance should never be guaranteed by a salesman', 'Google Ads always guarantees sales', 'Salesmen can promise any cost per lead', 'Google Ads replaces websites'],
    answer: 'RE IMAGE can set up campaigns, but ad performance should never be guaranteed by a salesman'
  },
  {
    id: 'q44',
    question: 'A client asks for a QR code but has no destination URL. What should you do?',
    options: ['Help define the destination or landing page before submitting the QR request', 'Generate a random destination', 'Use the admin portal URL', 'Say QR codes do not need links'],
    answer: 'Help define the destination or landing page before submitting the QR request'
  },
  {
    id: 'q45',
    question: 'Which is a good way to explain AI automation to a skeptical owner?',
    options: ['It handles repetitive intake, routing, reminders, and follow-up so the team can respond faster', 'It replaces the owner completely', 'It guarantees every caller buys', 'It only makes the website look colorful'],
    answer: 'It handles repetitive intake, routing, reminders, and follow-up so the team can respond faster'
  },
  {
    id: 'q46',
    question: 'What should a salesman do if a client asks for a delivery date on custom software?',
    options: ['Explain that admin/technical review is required before confirming timeline', 'Promise the fastest possible date', 'Avoid writing notes', 'Let the client choose any date'],
    answer: 'Explain that admin/technical review is required before confirming timeline'
  },
  {
    id: 'q47',
    question: 'Which detail best helps admin evaluate a custom portal request?',
    options: ['User roles, workflow steps, data fields, reports, integrations, and business goal', 'Only favorite color', 'Only the company slogan', 'Only salesman opinion'],
    answer: 'User roles, workflow steps, data fields, reports, integrations, and business goal'
  },
  {
    id: 'q48',
    question: 'A client asks why they need content if they are buying a website. What is the best answer?',
    options: ['Content builds trust and attention, while the website converts and organizes the next step', 'Content and websites are unrelated', 'A website alone guarantees traffic', 'Content is only decoration'],
    answer: 'Content builds trust and attention, while the website converts and organizes the next step'
  },
  {
    id: 'q49',
    question: 'Which action best protects RE IMAGE brand quality?',
    options: ['Be clear, document details, avoid false promises, and get admin approval for custom commitments', 'Overpromise to close faster', 'Hide objections from admin', 'Offer fake discounts'],
    answer: 'Be clear, document details, avoid false promises, and get admin approval for custom commitments'
  },
  {
    id: 'q50',
    question: 'A lead is interested but not ready to buy today. What should the salesman do?',
    options: ['Record the objection, send relevant proof, agree on a follow-up date, and keep the next step clear', 'Mark them spam', 'Pressure them until they hang up', 'Forget the conversation'],
    answer: 'Record the objection, send relevant proof, agree on a follow-up date, and keep the next step clear'
  }
];
