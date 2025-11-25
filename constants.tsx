
import React from 'react';
// Fix: Add ProcessStep and BlogPost to the type import to support the new constants.
import type { Service, Testimonial, FAQ, ProcessStep, BlogPost, PricingPlan } from './types';

// Helper Icon Components for Services
function SocialMediaIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  );
}

function WebsiteIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  );
}

function MarketingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.834 9.168-4.432" />
    </svg>
  );
}

function PropertyIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function VideoEditingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function CmoIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

function AiIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  );
}

function NoCodeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m0 10l8 4m0-14v10" />
    </svg>
  );
}

// --- Process Icons ---

function DiscoveryIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
    </svg>
  );
}

function SystemsCheckIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
  );
}

function MatchingOnboardingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function StrategyIcon() {
  return (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
     </svg>
  );
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: <DiscoveryIcon />,
    title: 'Discovery Call',
    description: "We clarify your goals, pain points, and the specific role you need to fill to ensure a perfect strategic alignment."
  },
  {
    icon: <SystemsCheckIcon />,
    title: 'Needs Assessment + Systems Check',
    description: "We audit your current tools and workflows (SOPs), identifying automation opportunities to prepare your business for seamless delegation."
  },
  {
    icon: <MatchingOnboardingIcon />,
    title: 'VA Matching + Onboarding',
    description: "We select the top 1% talent for your needs and handle the contracts, setup, and initial training so they are ready to perform."
  },
  {
    icon: <StrategyIcon />,
    title: 'Weekly Reporting + Monthly Strategy Alignment',
    description: "Receive consistent progress updates and join monthly strategy calls to optimize performance and scale your operations."
  }
];

export const SERVICES: Service[] = [
  {
    icon: <SocialMediaIcon />,
    title: 'Social Media Content',
    description: "Engaging content creation and management to grow your brand's online presence and connect with your audience."
  },
  {
    icon: <WebsiteIcon />,
    title: 'Website & Course Creation',
    description: 'From stunning websites to comprehensive online courses, we build the digital platforms you need to shine.'
  },
  {
    icon: <MarketingIcon />,
    title: 'Marketing & Branding',
    description: 'Data-driven strategies to define your brand, reach your target market, and accelerate your growth.'
  },
  {
    icon: <AiIcon />,
    title: 'AI Automations',
    description: 'We design and implement intelligent automation to streamline complex workflows, saving you time and boosting efficiency.'
  },
  {
    icon: <NoCodeIcon />,
    title: 'No-Code/Low Code Solutions',
    description: 'Building custom applications and tools for your business without extensive coding, delivered quickly and affordably.'
  },
  {
    icon: <PropertyIcon />,
    title: 'Property Management',
    description: 'Tech-enabled property management services to maximize your returns and minimize your hassle.'
  },
  {
    icon: <VideoEditingIcon />,
    title: 'Video Editing',
    description: 'Professional video editing to transform your raw footage into compelling stories that captivate your audience.'
  },
  {
    icon: <CmoIcon />,
    title: 'Chief Marketing Officer',
    description: 'Expert, high-level marketing leadership to guide your strategy, drive campaigns, and deliver measurable results.'
  }
];

// Helper components for Testimonials
// Fix: Refactored component to use an 'icon' prop instead of 'children' to fix TypeScript error.
const CompanyLogo = ({ icon }: { icon: React.ReactNode }) => (
  <div className="w-16 h-16 flex items-center justify-center">{icon}</div>
);

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "Operis VA Hub transformed our operations. The automated services they implemented saved us 20 hours a week.",
    name: 'Jane Doe',
    title: 'CEO',
    company: 'Innovate Inc.',
    profilePic: <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Jane Doe" className="w-16 h-16 rounded-full object-cover" loading="lazy" width="64" height="64" />,
    // Fix: Updated component usage to pass the SVG via the 'icon' prop.
    companyLogo: (
      <CompanyLogo icon={
        <svg className="w-10 h-10 text-baby-blue" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5-10-5-10 5z" />
        </svg>
      } />
    ),
  },
  {
    quote: "Delegating to Operis was the best decision for our team's productivity. My VA handles the daily grind, allowing me to focus on leading my team and driving strategic projects. It's been a complete game-changer.",
    name: 'Aegean Ral Aquino',
    title: 'Manager',
    company: 'Synergy Solutions',
    profilePic: <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Aegean Ral Aquino" className="w-16 h-16 rounded-full object-cover" loading="lazy" width="64" height="64" />,
    companyLogo: (
      <CompanyLogo icon={
        <svg className="w-10 h-10 text-platinum" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2l-5.5 9h11z"></path>
            <path d="M17.5 22l-5.5-9-5.5 9h11z"></path>
        </svg>
      } />
    ),
  },
  {
    quote: "The custom AI tool Operis VA Hub built for us has revolutionized our data analysis capabilities. Truly a game-changer.",
    name: 'John Smith',
    title: 'CTO',
    company: 'DataDriven Co.',
    profilePic: <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of John Smith" className="w-16 h-16 rounded-full object-cover" loading="lazy" width="64" height="64" />,
    // Fix: Updated component usage to pass the SVG via the 'icon' prop.
    companyLogo: (
      <CompanyLogo icon={
        <svg className="w-10 h-10 text-platinum" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 3v18h18" />
          <path d="M18.7 8a6 6 0 0 0-8.4 0" />
          <path d="M15.2 11.5a2.5 2.5 0 0 0-3.4 0" />
        </svg>
      } />
    ),
  },
  {
    quote: "Our customer satisfaction has soared since we launched the AI receptionist from Operis VA Hub. It's like having a 24/7 support team.",
    name: 'Emily White',
    title: 'Head of Customer Support',
    company: 'SupportFirst',
    profilePic: <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Emily White" className="w-16 h-16 rounded-full object-cover" loading="lazy" width="64" height="64" />,
    // Fix: Updated component usage to pass the SVG via the 'icon' prop.
    companyLogo: (
      <CompanyLogo icon={
        <svg className="w-10 h-10 text-french-bistre" viewBox="0 0 24 24" fill="currentColor">
           <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      } />
    ),
  },
  {
    quote: "The strategic integration consulting from Operis VA Hub was invaluable. They identified bottlenecks we didn't even know we had.",
    name: 'Michael Brown',
    title: 'COO',
    company: 'ScaleUp Solutions',
    profilePic: <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Michael Brown" className="w-16 h-16 rounded-full object-cover" loading="lazy" width="64" height="64" />,
    // Fix: Updated component usage to pass the SVG via the 'icon' prop.
    companyLogo: (
      <CompanyLogo icon={
        <svg className="w-10 h-10 text-baby-blue" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5v14M5 12h14"/>
        </svg>
      } />
    ),
  }
];

export const FAQS: FAQ[] = [
  {
    question: "How long does it take to get a Virtual Assistant?",
    answer: "We match you with a VA in just 7-10 days—no long hiring process!"
  },
  {
    question: "What if the Virtual Assistant isn’t the right fit?",
    answer: "We offer a 6-month Perfect Hire Guarantee, ensuring you get the best match."
  },
  {
    question: "What’s included in the Delegation Hub?",
    answer: "The Delegation Hub is a client-exclusive bonus packed with done-for-you SOPs, email scripts, task templates, ROI calculators, meeting systems, and more—everything you need to offload tasks quickly and efficiently."
  },
  {
    question: "How much does it cost to hire a VA?",
    answer: "We offer flexible packages based on hours, workload, and business needs. Book a free consultation to get a custom quote that fits your goals."
  },
  {
    question: "How do I communicate with my Virtual Assistant?",
    answer: "We use various communication tools, including email, Slack, Trello, Notion, Asana, and Zoom. You can choose the method that works best for you."
  },
  {
    question: "What if I’ve never hired or worked with a VA before?",
    answer: "No worries! Our team guides you through the entire process—from hiring to delegation. We even include guides and checklists inside the Delegation Hub to make onboarding easy."
  },
  {
     question: "What exactly is a Virtual Assistant?",
     answer: "A Virtual Assistant (VA) is a remote professional who provides administrative, technical, or creative assistance. At Operis, our VAs are tech-savvy experts who integrate into your workflow to handle tasks like email management, scheduling, social media, and more, allowing you to focus on growing your business."
  },
  {
      question: "What specific tasks can I delegate to an Operis VA?",
      answer: "You can delegate a wide range of tasks including inbox and calendar management, data entry, social media content creation and scheduling, research, customer support, and basic bookkeeping. We also have specialized VAs for higher-level operations, marketing leadership, and automation setups."
  },
  {
      question: "What is Operis's mission?",
      answer: "Our mission is to empower businesses by providing top-tier virtual assistant services that enhance productivity, streamline operations, and foster professional growth. We aim to help you work less and earn more by scaling your business with efficient, AI-powered talent."
  },
  {
      question: "Do you offer specific services like Social Media or Website creation?",
      answer: "Yes! Beyond general admin, we offer specialized services including Social Media Content management, Website & Course Creation, Marketing & Branding strategy, Property Management, Video Editing, and high-level Operations Manager or Fractional CMO support."
  },
  {
      question: "How does the process work?",
      answer: "It's simple: 1. You book a discovery call. 2. We identify your needs and match you with a VA (usually within 7-10 days). 3. We handle the contracts and onboarding. 4. You start delegating! We also provide ongoing support and weekly success calls to ensure everything runs smoothly."
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: '5 AI Tools That Will 10x Your Productivity in 2024',
    excerpt: 'Stop wasting time on manual tasks. We break down the top 5 AI-powered tools that can automate your workflow, from content creation to project management.',
    content: "In today's fast-paced digital landscape, productivity isn't just a buzzword—it's a necessity for survival. The good news is that artificial intelligence is no longer a futuristic concept; it's here, and it's ready to supercharge your workflow. By automating repetitive tasks, AI frees you up to focus on high-impact, strategic work that truly moves the needle. Let's dive into five game-changing AI tools that can 10x your productivity in 2024.\n\n1. OpenAI's GPT-4 (via ChatGPT Plus or API): Beyond just writing emails, this large language model can act as a brainstorming partner, a code debugger, a market research analyst, and a content strategist. Use it to generate outlines for reports, summarize long documents, or even create complex spreadsheet formulas from plain English descriptions. The key is to master the art of prompt engineering to get the most precise and useful outputs.\n\n2. Zapier/n8n for Automation: These platforms act as the digital glue connecting all your apps. Want to automatically save email attachments to Google Drive, notify your team in Slack about a new sale in Stripe, and add the customer to a Mailchimp sequence? Zapier and n8n make it possible with no-code or low-code interfaces. This eliminates countless hours of manual data entry and task switching, reducing errors and ensuring seamless workflows.\n\n3. Notion AI: If your team lives in Notion, its integrated AI features are a must-use. It can summarize meeting notes, extract action items, generate tables from unstructured data, and even help you draft project plans. By keeping the AI inside your primary workspace, you minimize context switching and keep your team aligned and efficient.\n\n4. Descript for Video & Audio: This tool uses AI to transcribe audio and video content, allowing you to edit it as easily as a text document. Need to remove filler words like 'um' and 'uh'? Descript can do it with a single click. It also offers AI-powered features for creating social media clips, generating subtitles, and even cloning your voice for quick audio corrections. It's an indispensable tool for content creators.\n\n5. Midjourney or DALL-E 3 for Visuals: Stuck on creating visuals for your blog posts, social media, or presentations? AI image generators can create stunning, unique images from simple text prompts. This not only saves you money on stock photography but also allows you to create perfectly tailored visuals that match your brand's aesthetic and message. From photorealistic images to abstract art, the possibilities are endless.\n\nBy integrating these tools into your daily routine, you're not just working faster; you're working smarter. The era of AI-augmented productivity is here, and early adopters will have a significant competitive advantage.",
    imageUrl: 'https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=1000&auto=format&fit=crop',
    author: 'Jane Doe',
    authorImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'July 15, 2024',
    category: 'AI & Automation',
  },
  {
    id: 2,
    title: 'The Art of Delegation: How to Effectively Outsource to a VA',
    excerpt: 'Hiring a Virtual Assistant is the first step. The next is mastering delegation. Learn our proven framework for assigning tasks, providing feedback, and building a seamless partnership.',
    content: "So, you've hired a Virtual Assistant. Congratulations! You've taken a crucial step toward reclaiming your time and focusing on growth. But the journey doesn't end there. The real magic happens when you master the art of delegation. Effective delegation isn't just about offloading tasks; it's about empowering your VA, creating clear systems, and building a partnership based on trust and communication.\n\n1. Start with Why: Before you delegate a task, explain its purpose. When your VA understands how their work contributes to the bigger picture, they're more engaged and can make better autonomous decisions. Instead of saying 'Please schedule these social media posts,' try 'We're trying to increase engagement with our audience on LinkedIn. Can you schedule these posts for optimal times and engage with any comments?'\n\n2. Create Crystal-Clear SOPs: Standard Operating Procedures (SOPs) are the cornerstone of effective delegation. Use tools like Loom to record a video of you performing the task while you explain each step. Document the process in a shared space like Notion or Google Docs. An SOP should be so clear that someone with zero prior knowledge could complete the task successfully. This initial time investment pays massive dividends in the long run.\n\n3. Define Success and Set Checkpoints: How will you know if the task was done correctly? Define what a successful outcome looks like. For ongoing tasks, set up regular checkpoints (e.g., a brief end-of-day summary email or a weekly 15-minute sync call). This allows for course correction and prevents small misunderstandings from becoming big problems.\n\n4. Delegate Outcomes, Not Just Tasks: As your relationship with your VA grows, move from delegating granular tasks to delegating desired outcomes. Instead of listing every step to plan a trip, you can say, 'Please book my travel to the New York conference next month. I need to arrive by Tuesday evening and stay near the convention center. My budget is X.' This empowers your VA to take ownership and use their resourcefulness.\n\n5. Provide Constructive Feedback: Feedback is a gift. Create a safe environment where your VA can both receive and give feedback. Be specific in your praise and gentle but direct in your critiques. Frame feedback around the process, not the person. For example, 'The report was great! For the next one, could we try adding a summary section at the top? It would help me get the key takeaways faster.'\n\nMastering delegation is a skill that transforms you from a frantic doer into a strategic leader. By investing in clear communication and robust systems, you're not just getting tasks done; you're building a scalable, efficient, and more enjoyable business.",
    imageUrl: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000&auto=format&fit=crop',
    author: 'John Smith',
    authorImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'July 10, 2024',
    category: 'Virtual Assistants',
  },
  {
    id: 3,
    title: 'Is Your Business Ready for a Fractional CMO?',
    excerpt: "Explore the benefits of hiring a high-level marketing expert on a part-time basis. We'll cover the signs your business is ready and the ROI you can expect.",
    content: "As a business owner, you're constantly juggling roles. But when it comes to marketing, there's a point where DIY strategies and random acts of marketing are no longer enough to drive sustainable growth. You need high-level strategy, but you may not be ready for the six-figure salary of a full-time Chief Marketing Officer (CMO). Enter the Fractional CMO.\n\nA Fractional CMO is a seasoned marketing executive who works with your business on a part-time, 'fractional' basis. They provide the same strategic leadership, team management, and data-driven insights as a full-time CMO, but at a fraction of the cost. So, how do you know if you're ready to make the leap?\n\nSigns You're Ready for a Fractional CMO:\n- You have a marketing team (or freelancers) but no clear leader.\n- Your marketing efforts feel disjointed and reactive rather than strategic.\n- You're not sure which channels are driving ROI.\n- You need high-level strategy to launch a new product or enter a new market.\n- You want to scale but don't have the budget for a full-time executive.\n\nThe ROI of a Fractional CMO:\nBy hiring a Fractional CMO, you get immediate access to senior-level expertise without the overhead. They can quickly audit your current efforts, identify gaps, and implement a data-driven strategy that aligns with your business goals. They can also mentor your existing team, set up proper tracking and reporting, and ensure your marketing dollars are being spent efficiently.\n\nAt Operis VA Hub, our Fractional CMOs are vetted experts with a proven track record of driving growth. If you're ready to take your marketing to the next level, it might be time to bring in a strategic partner who can guide the ship.",
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop',
    author: 'Michael Brown',
    authorImageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'June 28, 2024',
    category: 'Business Strategy',
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: 'Starter',
    description: 'Perfect for busy entrepreneurs needing help with daily admin tasks.',
    features: [
      '20 Hours / Month',
      'Dedicated Virtual Assistant',
      'Email & Calendar Management',
      'Data Entry & Research',
      'Weekly Status Reports',
      'No Long-Term Contracts'
    ],
    cta: 'Get Started'
  },
  {
    name: 'Growth',
    description: 'Designed for growing businesses ready to scale operations.',
    features: [
      '40 Hours / Month',
      'Dedicated Virtual Assistant',
      'Social Media Management',
      'Basic Content Creation',
      'Customer Support (Email/Chat)',
      'Bi-Weekly Strategy Calls',
      'Priority Support'
    ],
    isPopular: true,
    cta: 'Start Growing'
  },
  {
    name: 'Pro',
    description: 'Full-time support for established teams and executives.',
    features: [
      '80 Hours / Month',
      'Dedicated Pro Virtual Assistant',
      'Project Management',
      'Advanced Automation Setup',
      'CRM Management',
      'Weekly Strategy Calls',
      'Slack/Teams Integration'
    ],
    cta: 'Go Pro'
  },
  {
    name: 'Enterprise',
    description: 'Custom solutions for large organizations with complex needs.',
    features: [
      'Custom Hours & Team Size',
      'Dedicated Team Lead / OBM',
      'Specialized Roles (Video, Web, etc.)',
      'Full Tech Stack Audit & Setup',
      '24/7 Coverage Options',
      'Daily Reporting & KPIs',
      'White-Glove Onboarding'
    ],
    cta: 'Contact Sales'
  }
];
