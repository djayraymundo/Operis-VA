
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

// --- New Process Icons ---

function DiscoveryIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
    </svg>
  );
}

function OnboardingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
    </svg>
  );
}

function ContractIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
       <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 11a4 4 0 100-8 4 4 0 000 8z" />
       <path strokeLinecap="round" strokeLinejoin="round" d="M20 8v6M23 11h-6" />
    </svg>
  );
}

function MatchingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function KickoffIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
  );
}

function SuccessIcon() {
  return (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: <DiscoveryIcon />,
    title: 'Discovery Call',
    description: "We dive deep into your business goals, pain points, and operational challenges to understand exactly what you need to scale."
  },
  {
    icon: <OnboardingIcon />,
    title: 'Onboarding Form',
    description: "You share the details—tools you use, time zone preferences, and specific skills required—so we can pinpoint your perfect match."
  },
  {
    icon: <ContractIcon />,
    title: 'Contract + Invoice',
    description: "Simple, transparent agreements with no hidden fees. We handle the paperwork quickly so we can focus on the work."
  },
  {
    icon: <MatchingIcon />,
    title: 'VA Matching',
    description: "Our AI-enhanced recruitment system identifies and screens the ideal candidate for your specific needs within 24-48 hours."
  },
  {
    icon: <KickoffIcon />,
    title: 'Kickoff Call',
    description: "Meet your new dedicated VA. We facilitate the introduction, set expectations, and establish communication protocols for a smooth start."
  },
  {
    icon: <SuccessIcon />,
    title: 'Weekly Success Call',
    description: "We don't just set it and forget it. We provide ongoing monitoring, optimization, and support to ensure long-term success."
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
    content: "As a business owner, you're constantly juggling roles. But when it comes to marketing, there's a point where DIY strategies and random acts of marketing are no longer enough to drive sustainable growth. You need high-level strategy, but you may not be ready for the six-figure salary of a full-time Chief Marketing Officer (CMO). Enter the Fractional CMO.\n\nA Fractional CMO is a seasoned marketing executive who works with your business on a part-time, 'fractional' basis. They provide the same strategic leadership, team management, and data-driven insights as a full-time CMO, but at a fraction of the cost. So, how do you know if you're ready to make the leap?\n\nSigns You're Ready for a Fractional CMO:\n1. You've Hit a Growth Plateau: Your revenue has stagnated, and the marketing tactics that used to work are no longer delivering results. You're stuck and need an expert to identify new growth levers.\n\n2. Your Marketing Lacks a Cohesive Strategy: You're active on social media, sending emails, and maybe running some ads, but there's no overarching strategy connecting these efforts. Your marketing feels disjointed and reactive rather than proactive.\n\n3. You Don't Know Your Numbers: You're spending money on marketing but can't confidently say what your Customer Acquisition Cost (CAC), Lifetime Value (LTV), or channel-specific ROI is. A Fractional CMO lives and breathes these metrics.\n\n4. Your Team Needs Leadership: You might have a marketing coordinator or a few specialists, but they lack the senior leadership to guide their efforts, prioritize initiatives, and develop their skills.\n\n5. You're the Marketing Bottleneck: As the founder, you're still the one trying to approve every ad, write every email, and post on social media. Your time is better spent on vision and product, but you can't let go without a trusted leader in place.\n\nThe ROI of a Fractional CMO:\nThe return on investment comes in many forms. They bring a strategic framework to your marketing, ensuring every dollar spent is aligned with your business goals. They install processes and analytics, giving you clear visibility into what's working. They mentor your existing team, leveling up your in-house capabilities. Most importantly, they free you from the marketing weeds, allowing you to be the visionary CEO your company needs. If any of the signs above resonate with you, it might be time to explore how a Fractional CMO can ignite your next stage of growth.",
    imageUrl: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1000&auto=format&fit=crop',
    author: 'Emily White',
    authorImageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'July 1, 2024',
    category: 'Marketing Strategy',
  },
   {
    id: 4,
    title: 'Building Your First Online Course: A Step-by-Step Guide',
    excerpt: 'Turn your expertise into a revenue stream. This guide covers everything from platform selection and curriculum design to marketing your finished course.',
    content: "Creating an online course is a powerful way to monetize your expertise, build a community, and create a scalable revenue stream. But the process can feel daunting. Where do you even start? This step-by-step guide will demystify the process and set you on the path to success.\n\nStep 1: Validate Your Idea. Before you build anything, make sure there's a demand for your course topic. Talk to your audience. Run a poll on social media. Survey your email list. Ask them what they're struggling with. A successful course solves a specific, painful problem for a specific group of people. Your goal is to find the intersection of what you're an expert in and what people are willing to pay to learn.\n\nStep 2: Outline Your Curriculum. Once your idea is validated, map out the learning journey. Start with the end result: what transformation will your students have achieved by the end of the course? Work backward from there. Break down the journey into logical modules, and then break down each module into individual lessons. A good curriculum takes students from A to Z in a clear, organized, and digestible way. Keep lessons short and focused on a single concept.\n\nStep 3: Choose Your Platform. There are many platforms to host your course, each with its own pros and cons. All-in-one platforms like Kajabi or Teachable are user-friendly and handle everything from video hosting to payment processing. Alternatively, you can use a WordPress plugin like LearnDash for more control and lower fees, though it requires more technical setup. Choose the platform that best fits your technical comfort level and budget.\n\nStep 4: Create Your Content. This is the core of the work. For each lesson, you'll need to create the content. This usually involves recording and editing videos (using tools like Loom, Camtasia, or Descript), creating worksheets or PDFs, and writing lesson descriptions. Focus on high-quality audio and clear, engaging visuals. You don't need a Hollywood studio; a good microphone and simple screen-recording software are often enough to get started.\n\nStep 5: Price and Launch Your Course. Research what similar courses are charging. Consider the value and transformation you're providing. When it's time to launch, build excitement! Host a webinar, run a pre-sale to your email list with a special discount, and share behind-the-scenes content on social media. A well-executed launch can make or break your course's success.\n\nBuilding an online course is a marathon, not a sprint. But by following a structured process and focusing on delivering real value to your students, you can create a valuable asset that generates income and impact for years to come.",
    imageUrl: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=1000&auto=format&fit=crop',
    author: 'Michael Brown',
    authorImageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'June 25, 2024',
    category: 'Digital Products',
  },
  {
    id: 5,
    title: 'Zapier vs. n8n: Which Automation Platform is Right for You?',
    excerpt: 'A deep dive into two of the most popular automation tools. We compare features, pricing, and use cases to help you make an informed decision for your business.',
    content: "In the world of business automation, two names frequently come up: Zapier and n8n. Both are powerful tools that connect your apps and automate workflows, but they cater to slightly different needs and philosophies. Let's break down the key differences to help you choose the right one for your business.\n\nZapier: The King of Simplicity and Connectivity\nZapier is the undisputed market leader, and for good reason. Its biggest strengths are its ease of use and the sheer number of apps it supports (over 5,000). With its intuitive, linear 'trigger-and-action' interface, almost anyone can build a 'Zap' in minutes without writing a single line of code. \n\nWho is Zapier for? \n- Beginners and non-technical users.\n- Businesses that need to connect with a wide variety of niche or mainstream apps.\n- Teams who prioritize speed of implementation over complex logic.\n\nPricing: Zapier operates on a task-based subscription model. The more tasks you automate, the higher the monthly fee. This can become expensive for high-volume workflows.\n\n---\n\nn8n: The Powerhouse of Flexibility and Control\nn8n (pronounced 'n-eight-n') is an open-source, 'fair-code' alternative that offers significantly more power and flexibility. Its visual, node-based canvas allows you to build complex, multi-path workflows with branching logic, merging, and error handling that are difficult or impossible in Zapier. You can also host n8n on your own servers, giving you complete data control and privacy.\n\nWho is n8n for?\n- Users with some technical aptitude (though it's still low-code).\n- Businesses that need complex, multi-step automations.\n- Companies with high-volume workflows looking for a more cost-effective solution.\n- Anyone who needs to process and transform data as part of their automation.\n\nPricing: n8n offers a generous free self-hosted option. Their cloud plans are also generally more affordable than Zapier's for a similar volume of tasks, making it a highly cost-effective choice for scaling companies.\n\n---\n\nThe Verdict:\nChoose Zapier if your priority is a massive app library and getting simple automations up and running as quickly as possible, and you're less sensitive to price.\n\nChoose n8n if you need to build more complex, powerful workflows, want more control over your data, and are looking for a more scalable and cost-effective solution in the long run. \n\nAt Operis, we are experts in both. We often start clients with Zapier for quick wins and then migrate them to n8n as their automation needs become more sophisticated. The best tool is the one that solves your problem, and sometimes, the answer is using both!",
    imageUrl: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1000&auto=format&fit=crop',
    author: 'Jane Doe',
    authorImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'June 18, 2024',
    category: 'AI & Automation',
  },
  {
    id: 6,
    title: 'Beyond the Inbox: Unlocking the Full Potential of Your VA',
    excerpt: "Your Virtual Assistant can do more than just manage emails. Discover how to leverage their skills for project management, content creation, and strategic planning.",
    content: "When many entrepreneurs first hire a Virtual Assistant, their primary goal is simple: achieve 'Inbox Zero' and get their chaotic calendar under control. While these are fantastic starting points, limiting your VA to purely administrative tasks means you're leaving a massive amount of value on the table. A truly great VA can evolve into a strategic partner who actively contributes to the growth of your business. Here's how to unlock their full potential.\n\n1. Project & Operations Management: Your VA has a unique, ground-level view of your business operations. Leverage that! Train them to manage projects using tools like Asana, Trello, or ClickUp. They can be responsible for tracking deadlines, following up with team members, and ensuring deliverables are on schedule. This elevates them from a task-doer to a process-owner, freeing up your mental bandwidth significantly.\n\n2. Content Creation & Repurposing: Is your VA a strong writer? Put those skills to use. They can transform your raw ideas or a video you recorded into a blog post, a series of social media updates, or an email newsletter. This content repurposing is an incredibly efficient way to maximize the reach of your core message without creating everything from scratch yourself.\n\n3. Customer Service & Community Management: Your VA can be the friendly front line of your business. They can handle initial customer support inquiries, manage your social media comments and DMs, and help build a thriving community around your brand. This ensures your customers feel heard and supported, which is crucial for retention and loyalty.\n\n4. Research & Reporting: Before your next big decision, have your VA do the legwork. They can research competitors, compile industry data, or create weekly reports on your key business metrics (KPIs). Having this information pre-digested and presented clearly allows you to make faster, more informed strategic decisions.\n\n5. Gatekeeping & Prioritization: Empower your VA to be a proactive gatekeeper. Give them the authority to decline meetings that don't align with your priorities, filter emails so you only see what's truly important, and manage your time to ensure you're always working on your most valuable tasks. A great VA doesn't just manage your calendar; they protect your focus.\n\nTo make this transition, you need to invest in your VA. Provide them with training, give them clear authority, and include them in strategic conversations. When you stop seeing your VA as just an administrative assistant and start viewing them as a key team member, their potential—and your business's potential—becomes limitless.",
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop',
    author: 'Aegean Ral Aquino',
    authorImageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'June 12, 2024',
    category: 'Virtual Assistants',
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Essential Support",
    description: "Perfect for busy entrepreneurs needing to offload daily administrative chaos.",
    features: [
      "Dedicated Virtual Assistant",
      "Email & Calendar Management",
      "Data Entry & Internet Research",
      "Travel & Itinerary Planning",
      "Basic Customer Support",
      "Weekly Progress Reports"
    ]
  },
  {
    name: "Growth Partner",
    description: "Designed for growing businesses requiring specialized support and content management.",
    features: [
      "Includes Essential Support Features",
      "Social Media Management",
      "Basic Graphic Design (Canva)",
      "CRM & Lead Management",
      "Newsletter & Email Marketing",
      "Bi-Weekly Strategy Calls"
    ],
    isPopular: true
  },
  {
    name: "Ultimate Scale",
    description: "Comprehensive support with specialized skills for businesses ready to dominate.",
    features: [
      "Includes Growth Partner Features",
      "Advanced AI & Automation Setup",
      "Video Editing & Multimedia",
      "Project Management",
      "Website Updates & Maintenance",
      "Priority Support & Success Manager"
    ]
  }
];
