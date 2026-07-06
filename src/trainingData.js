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
    options: ['Rahjay Lugg', 'Ahmad Faraj', 'John from Car Craf', 'John from Rent Me CT'],
    answer: 'Rahjay Lugg'
  },
  {
    id: 'q2',
    question: 'Who is the technical director of RE IMAGE?',
    options: ['Ahmad Faraj', 'Rahjay Lugg', 'John from Car Craf', 'John from Rent Me CT'],
    answer: 'Ahmad Faraj'
  },
  {
    id: 'q3',
    question: 'Who was RE IMAGE first client?',
    options: ['John from Car Craf', 'John from Rent Me CT', 'John from Car Craft', 'John from CT Auto Works'],
    answer: 'John from Car Craf'
  },
  {
    id: 'q4',
    question: 'Which city is RE IMAGE most prominent in?',
    options: ['Hartford', 'Manchester', 'Farmington', 'New Britain'],
    answer: 'Hartford'
  },
  {
    id: 'q5',
    question: 'What is the clearest goal of RE IMAGE?',
    options: ['To help clients become more efficient and marketable so they can acquire more customers', 'To make clients look better online without changing operations', 'To focus mainly on content so clients get more attention', 'To build software first and let marketing come later'],
    answer: 'To help clients become more efficient and marketable so they can acquire more customers'
  },
  {
    id: 'q6',
    question: 'Where does RE IMAGE get QR codes?',
    options: ['We generate them ourselves', 'We create them through the client portal only', 'We order them through a QR vendor after payment', 'We have clients generate them and submit the file'],
    answer: 'We generate them ourselves'
  },
  {
    id: 'q7',
    question: 'Which list best describes RE IMAGE technical services?',
    options: ['Python desktop software, websites and portals, inventory tracking, admin portals, and AI automation', 'Websites, social media posts, Google Ads, flyers, and brand photos', 'Client portals, payroll setup, taxes, bookkeeping, and bank accounts', 'Inventory tracking, logo design, business cards, email signatures, and flyers'],
    answer: 'Python desktop software, websites and portals, inventory tracking, admin portals, and AI automation'
  },
  {
    id: 'q8',
    question: 'Which list best describes RE IMAGE marketing services?',
    options: ['Social media management, networking, video/photo shoots, and Google Ads campaign setup', 'Website hosting, admin dashboards, QR systems, and inventory tracking', 'Logo refreshes, business cards, flyers, and email signatures only', 'Cold calls, door knocking, direct mail, and sponsorship packages'],
    answer: 'Social media management, networking, video/photo shoots, and Google Ads campaign setup'
  },
  {
    id: 'q9',
    question: 'A prospect asks to see RE IMAGE work before booking a call. What should you do?',
    options: ['Send them to the Our Work page on the website', 'Send them to the Careers page so they can see the sales process', 'Send screenshots from the salesman dashboard', 'Tell them admin will describe the work later without proof'],
    answer: 'Send them to the Our Work page on the website'
  },
  {
    id: 'q10',
    question: 'Why does RE IMAGE build admin portals for clients?',
    options: ['So they can track orders, customers, revenue, inventory, and operations', 'So they can replace their public website with a private login', 'So salesmen can review all client revenue and commissions', 'So customers can edit the business inventory themselves'],
    answer: 'So they can track orders, customers, revenue, inventory, and operations'
  },
  {
    id: 'q11',
    question: 'A business owner says, "I already have Instagram, I do not need a website." What is the best response?',
    options: ['Explain that a website creates a trusted home base for proof, services, lead capture, and conversion beyond social media', 'Explain that Instagram should be deleted once the website launches', 'Explain that a website matters only if they also buy Google Ads', 'Explain that social media is better than a website for every service business'],
    answer: 'Explain that a website creates a trusted home base for proof, services, lead capture, and conversion beyond social media'
  },
  {
    id: 'q12',
    question: 'A client wants inventory tracking and customer records in one place. Which offer direction fits best?',
    options: ['A custom admin portal or business system', 'A social media content package with weekly posting only', 'A QR code campaign that points to their existing website', 'A Google Ads setup without workflow changes'],
    answer: 'A custom admin portal or business system'
  },
  {
    id: 'q13',
    question: 'A restaurant misses calls during rush hours. Which RE IMAGE service should you discuss first?',
    options: ['AI receptionist or automated intake workflow', 'Google Ads campaign setup before fixing call capture', 'Inventory tracking dashboard for kitchen supplies', 'A photo/video shoot for stronger social content'],
    answer: 'AI receptionist or automated intake workflow'
  },
  {
    id: 'q14',
    question: 'A client asks for a custom automation you have never seen before. What should you do?',
    options: ['Collect details and tell them admin/technical approval is required before promising scope or price', 'Give a rough promise if it sounds similar to another project', 'Quote a starter price and say technical details can be handled later', 'Tell them it is probably possible and set a delivery date after the call'],
    answer: 'Collect details and tell them admin/technical approval is required before promising scope or price'
  },
  {
    id: 'q15',
    question: 'Which information belongs in a strong lead note?',
    options: ['Pain point, decision maker, service interest, objection, next action, timeline, and follow-up date', 'Business name, phone number, and whether they seemed friendly', 'Service interest, estimated price, and a short reminder to call sometime', 'Client name, city, industry, and the salesman personal opinion'],
    answer: 'Pain point, decision maker, service interest, objection, next action, timeline, and follow-up date'
  },
  {
    id: 'q16',
    question: 'A client says, "That price is high." Which response is best?',
    options: ['Reframe around missed leads, wasted time, trust, follow-up, and business value', 'Immediately compare the price to competitors and lower expectations', 'Offer to ask admin for a discount before discussing value', 'Shift the conversation to the cheapest service on the website'],
    answer: 'Reframe around missed leads, wasted time, trust, follow-up, and business value'
  },
  {
    id: 'q17',
    question: 'What should you never promise without admin approval?',
    options: ['Custom scope, discounts, timelines, financing terms, guaranteed results, or special integrations', 'Service categories, standard commission, proof resources, and follow-up steps', 'The founder name, first client, city, and QR code process', 'Study material, resource files, dashboard rules, and exam requirements'],
    answer: 'Custom scope, discounts, timelines, financing terms, guaranteed results, or special integrations'
  },
  {
    id: 'q18',
    question: 'A client wants QR codes for table signs, flyers, and invoices. What details should you collect?',
    options: ['Destination URL, purpose, preferred label, due date, and notes', 'Business name, brand colors, Instagram link, and budget range', 'Client name, phone number, flyer size, and preferred font', 'Website homepage, logo file, salesman note, and invoice amount'],
    answer: 'Destination URL, purpose, preferred label, due date, and notes'
  },
  {
    id: 'q19',
    question: 'What is the standard commission rate shown to sales representatives?',
    options: ['20 percent', '15 percent', '25 percent', '30 percent'],
    answer: '20 percent'
  },
  {
    id: 'q20',
    question: 'What score is required to pass the final exam?',
    options: ['75 percent', '70 percent', '80 percent', '85 percent'],
    answer: '75 percent'
  },
  {
    id: 'q21',
    question: 'What does passing the exam unlock and earn?',
    options: ['Dashboard access and a $50 passing bonus', 'Dashboard access and a $25 onboarding bonus', 'Resources access and a $50 application bonus', 'Lead assignment access and a $100 closing bonus'],
    answer: 'Dashboard access and a $50 passing bonus'
  },
  {
    id: 'q22',
    question: 'When should a salesman unlock the dashboard?',
    options: ['After admin acceptance, completion of all study/resources, and passing the exam', 'After admin acceptance and opening every PDF resource', 'After submitting an application and completing study notes', 'After passing the exam even if admin has not accepted them'],
    answer: 'After admin acceptance, completion of all study/resources, and passing the exam'
  },
  {
    id: 'q23',
    question: 'A prospect says, "I just need more customers." What is the best discovery question?',
    options: ['Where are leads currently coming from, and where do they get lost after first contact?', 'Which package are you ready to buy before we talk through the problem?', 'Would you rather focus on social posts or a website first?', 'How much can you spend today if the system sounds useful?'],
    answer: 'Where are leads currently coming from, and where do they get lost after first contact?'
  },
  {
    id: 'q24',
    question: 'A client has scattered messages across texts, DMs, and email. Which value should you emphasize?',
    options: ['A portal/intake system can centralize requests and reduce missed follow-up', 'A Google Ads campaign can replace the need to organize messages', 'A content package can make scattered messages less important', 'A QR code can centralize all internal communication by itself'],
    answer: 'A portal/intake system can centralize requests and reduce missed follow-up'
  },
  {
    id: 'q25',
    question: 'A client asks whether RE IMAGE can guarantee a specific amount of revenue. What should you say?',
    options: ['No guaranteed results; we build systems that improve presence, efficiency, lead capture, and follow-up', 'We can guarantee revenue only if they buy the full-scale system', 'We can guarantee lead volume, but not closed customers', 'We can guarantee results if they also run Google Ads'],
    answer: 'No guaranteed results; we build systems that improve presence, efficiency, lead capture, and follow-up'
  },
  {
    id: 'q26',
    question: 'Which service connects most directly to setting up campaigns for paid search traffic?',
    options: ['Google Ads campaign setup', 'Social media management with organic posting', 'Website SEO foundation and page structure', 'AI receptionist lead capture workflow'],
    answer: 'Google Ads campaign setup'
  },
  {
    id: 'q27',
    question: 'A contractor needs before/after content, regular posts, and a stronger local image. Which offer fits?',
    options: ['Social media management with video/photo shoots and a growth system', 'Website hosting with no content or follow-up plan', 'QR code campaign connected only to their homepage', 'Admin portal build before discussing customer acquisition'],
    answer: 'Social media management with video/photo shoots and a growth system'
  },
  {
    id: 'q28',
    question: 'Why should salesmen avoid pressure tactics?',
    options: ['RE IMAGE protects trust by clarifying, educating, and moving to honest next commitments', 'RE IMAGE closes faster by pushing urgency before scope is confirmed', 'RE IMAGE lets each salesman decide discounts to keep momentum', 'RE IMAGE avoids objections by moving every lead straight to admin'],
    answer: 'RE IMAGE protects trust by clarifying, educating, and moving to honest next commitments'
  },
  {
    id: 'q29',
    question: 'A prospect says, "Send me info." What is the strongest next move?',
    options: ['Send relevant proof/resources and set a specific follow-up time', 'Send the full website link and wait for them to reach back out', 'Send pricing first and ask them to choose a package alone', 'Send the Our Work page but avoid scheduling a next step'],
    answer: 'Send relevant proof/resources and set a specific follow-up time'
  },
  {
    id: 'q30',
    question: 'What should an invoice request include?',
    options: ['Client contact, service/package, price, deposit terms, due date, notes, and special terms', 'Client contact, service/package, preferred colors, QR destination, and logo file', 'Business name, industry, estimated value, next follow-up, and objection', 'Client email, phone, Google Ads budget, social media goals, and referral source'],
    answer: 'Client contact, service/package, price, deposit terms, due date, notes, and special terms'
  },
  {
    id: 'q31',
    question: 'A business owner wants customers to submit requests and track status without constant texting. What should you recommend?',
    options: ['A client portal or request workflow', 'A social media calendar with scheduled posts only', 'A Google Ads campaign to increase form submissions first', 'A QR code that sends customers to the public homepage'],
    answer: 'A client portal or request workflow'
  },
  {
    id: 'q32',
    question: 'Which phrase best positions RE IMAGE?',
    options: ['A business systems studio that combines websites, portals, automations, marketing, and operational workflows', 'A marketing agency focused mainly on social media, ads, and brand visibility', 'A software shop focused mainly on portals, dashboards, and internal tools', 'A web design studio focused mainly on modern websites and SEO'],
    answer: 'A business systems studio that combines websites, portals, automations, marketing, and operational workflows'
  },
  {
    id: 'q33',
    question: 'A client asks for a cheaper competitor comparison. What should you focus on?',
    options: ['Scope, workflow value, proof, ongoing support, and what problem each option actually solves', 'The competitor price, their website design, and whether they include Google Ads', 'How fast RE IMAGE can deliver compared with the cheaper vendor', 'Whether the competitor offers social content, websites, and automation together'],
    answer: 'Scope, workflow value, proof, ongoing support, and what problem each option actually solves'
  },
  {
    id: 'q34',
    question: 'What is the best reason to ask about current follow-up process?',
    options: ['To find where leads are lost and where automation or portals can create value', 'To decide whether social media or Google Ads should always come first', 'To identify the cheapest service package the client might accept', 'To determine whether the owner needs branding before operations'],
    answer: 'To find where leads are lost and where automation or portals can create value'
  },
  {
    id: 'q35',
    question: 'A lead says, "We are too busy to set up anything new." What response fits RE IMAGE sales?',
    options: ['Explain that the right system is built to reduce repetitive work, then propose a simple first step', 'Recommend waiting until business slows down so implementation feels easier', 'Shift them to social media because operations are too busy to discuss', 'Promise the setup will not need any client input or decisions'],
    answer: 'Explain that the right system is built to reduce repetitive work, then propose a simple first step'
  },
  {
    id: 'q36',
    question: 'Which data should salesmen protect from unauthorized sharing?',
    options: ['Admin-only sales data, client data, internal notes, and portal access', 'Public website links, service descriptions, brand story, and proof pages', 'General sales scripts, public pricing context, city focus, and company mission', 'Study guide content, resource names, founder name, and first-client history'],
    answer: 'Admin-only sales data, client data, internal notes, and portal access'
  },
  {
    id: 'q37',
    question: 'A client asks for inventory tracking, invoices, and customer records. Which discovery path is best?',
    options: ['Map their current workflow, users, data, reports, pain points, and approval needs before quoting', 'Recommend a standard website package first and add operations later', 'Start with a QR request so admin can see if they are serious', 'Ask for their budget first and shape the portal around that number'],
    answer: 'Map their current workflow, users, data, reports, pain points, and approval needs before quoting'
  },
  {
    id: 'q38',
    question: 'A prospect asks, "What makes an admin portal valuable?" Which answer is strongest?',
    options: ['It turns scattered operations into trackable orders, customers, revenue, inventory, and tasks', 'It gives customers a public page to read services and submit contact forms', 'It mainly improves branding by making the business look more technical', 'It replaces social media by keeping all customer attention inside the dashboard'],
    answer: 'It turns scattered operations into trackable orders, customers, revenue, inventory, and tasks'
  },
  {
    id: 'q39',
    question: 'Which prospect is the strongest fit for RE IMAGE?',
    options: ['A business losing leads, managing work manually, needing proof, follow-up, or cleaner systems', 'A business with strong systems that only wants a one-time logo touchup', 'A business with no follow-up issue but wants to compare cheap website prices', 'A business interested only in free advice with no plan to change process'],
    answer: 'A business losing leads, managing work manually, needing proof, follow-up, or cleaner systems'
  },
  {
    id: 'q40',
    question: 'A client asks if the salesman can approve financing terms. What should the salesman do?',
    options: ['Tell them financing or funding terms require admin approval and collect details', 'Explain likely options and let them know the plan is basically approved', 'Offer a small informal payment plan if it helps keep the deal moving', 'Tell them funding is available only after they sign the invoice'],
    answer: 'Tell them financing or funding terms require admin approval and collect details'
  },
  {
    id: 'q41',
    question: 'What should a salesman do after a serious discovery call?',
    options: ['Enter professional notes, set follow-up, and submit any needed admin request with complete details', 'Enter a short note and wait for admin to decide the next follow-up', 'Send the Our Work page and avoid adding too many notes until they commit', 'Mark the lead as strong and submit only the client contact information'],
    answer: 'Enter professional notes, set follow-up, and submit any needed admin request with complete details'
  },
  {
    id: 'q42',
    question: 'A prospect wants both marketing and operations help. Which framing is best?',
    options: ['RE IMAGE can improve marketability while also building systems that capture, manage, and follow up with customers', 'RE IMAGE should start with marketing first because operations can wait until leads increase', 'RE IMAGE should start with operations first because marketability depends on internal tools', 'RE IMAGE should split marketing and systems into separate conversations with no overlap'],
    answer: 'RE IMAGE can improve marketability while also building systems that capture, manage, and follow up with customers'
  },
  {
    id: 'q43',
    question: 'Which statement about Google Ads is safest and most accurate?',
    options: ['RE IMAGE can set up campaigns, but ad performance should never be guaranteed by a salesman', 'RE IMAGE can set up campaigns and estimate exact lead costs before discovery', 'RE IMAGE can guarantee ad traffic if the website and follow-up are strong', 'RE IMAGE should sell Google Ads before discussing lead capture or website quality'],
    answer: 'RE IMAGE can set up campaigns, but ad performance should never be guaranteed by a salesman'
  },
  {
    id: 'q44',
    question: 'A client asks for a QR code but has no destination URL. What should you do?',
    options: ['Help define the destination or landing page before submitting the QR request', 'Use their public homepage until the client decides the final campaign', 'Submit the QR request with notes asking admin to choose a destination', 'Use their Instagram page because QR codes work best with social media'],
    answer: 'Help define the destination or landing page before submitting the QR request'
  },
  {
    id: 'q45',
    question: 'Which is a good way to explain AI automation to a skeptical owner?',
    options: ['It handles repetitive intake, routing, reminders, and follow-up so the team can respond faster', 'It mainly improves brand perception by making the website feel more modern', 'It should be used first when a business wants better social media engagement', 'It replaces the need for a client portal because all communication becomes automatic'],
    answer: 'It handles repetitive intake, routing, reminders, and follow-up so the team can respond faster'
  },
  {
    id: 'q46',
    question: 'What should a salesman do if a client asks for a delivery date on custom software?',
    options: ['Explain that admin/technical review is required before confirming timeline', 'Give a tentative date and say admin will try to honor it', 'Use the timeline from a similar project if the client needs an answer', 'Tell them timelines depend mostly on how fast they can pay'],
    answer: 'Explain that admin/technical review is required before confirming timeline'
  },
  {
    id: 'q47',
    question: 'Which detail best helps admin evaluate a custom portal request?',
    options: ['User roles, workflow steps, data fields, reports, integrations, and business goal', 'Brand colors, logo files, social links, preferred fonts, and page inspiration', 'Service package, invoice price, deposit terms, due date, and referral source', 'Industry, city, competitor websites, Google Ads budget, and content schedule'],
    answer: 'User roles, workflow steps, data fields, reports, integrations, and business goal'
  },
  {
    id: 'q48',
    question: 'A client asks why they need content if they are buying a website. What is the best answer?',
    options: ['Content builds trust and attention, while the website converts and organizes the next step', 'Content is mostly for existing customers, while the website is for new customers only', 'Content should come after the website because conversion matters before attention', 'Content matters only if the client is also paying for Google Ads'],
    answer: 'Content builds trust and attention, while the website converts and organizes the next step'
  },
  {
    id: 'q49',
    question: 'Which action best protects RE IMAGE brand quality?',
    options: ['Be clear, document details, avoid false promises, and get admin approval for custom commitments', 'Keep momentum by giving rough answers and letting admin clean up the details', 'Use confident language even before admin confirms price, scope, or timeline', 'Focus on closing first, then document objections after the client agrees'],
    answer: 'Be clear, document details, avoid false promises, and get admin approval for custom commitments'
  },
  {
    id: 'q50',
    question: 'A lead is interested but not ready to buy today. What should the salesman do?',
    options: ['Record the objection, send relevant proof, agree on a follow-up date, and keep the next step clear', 'Send the Our Work page and wait until they reach back out on their own', 'Mark them as contacted and move on unless they ask for pricing', 'Send a broad service list and avoid scheduling until they show stronger intent'],
    answer: 'Record the objection, send relevant proof, agree on a follow-up date, and keep the next step clear'
  }
];
