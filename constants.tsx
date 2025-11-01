
import React from 'react';
// Fix: Add ProcessStep and BlogPost to the type import to support the new constants.
import type { Service, Testimonial, FAQ, ProcessStep, BlogPost } from './types';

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

function BookkeepingIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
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

function OperationsIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-baby-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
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

// Fix: Add icon components for process steps to be used in PROCESS_STEPS constant.
// Helper Icon Components for Process Steps
function SubscribeIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}

function RequestIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-14L4 7m0 10l8 4m0-14v10" />
    </svg>
  );
}

function TestIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function LeaderIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

// Fix: Add PROCESS_STEPS constant to resolve import error in ProcessSection.tsx.
export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: <SubscribeIcon />,
    title: 'Subscribe to a Plan',
    description: "Choose a plan that fits your business needs and get ready to delegate. Our onboarding is quick and seamless."
  },
  {
    icon: <RequestIcon />,
    title: 'Submit Unlimited Requests',
    description: "Once subscribed, you can submit as many tasks as you need. Our system is designed for flexibility and scale."
  },
  {
    icon: <BuildIcon />,
    title: 'We Build Your Solution',
    description: "Your dedicated VA gets to work, implementing workflows, automating processes, and managing your tasks with precision."
  },
  {
    icon: <TestIcon />,
    title: 'We Test & Optimize',
    description: "We continuously test and refine the solutions we build, ensuring they are efficient, effective, and perfectly aligned with your goals."
  },
  {
    icon: <LeaderIcon />,
    title: 'Become an Industry Leader',
    description: "With your operations streamlined and automated, you're free to focus on high-level strategy and lead your industry."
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
    icon: <PropertyIcon />,
    title: 'Property Management',
    description: 'Tech-enabled property management services to maximize your returns and minimize your hassle.'
  },
  {
    icon: <BookkeepingIcon />,
    title: 'Bookkeeping',
    description: 'Accurate and organized bookkeeping to keep your finances in check and provide clear business insights.'
  },
  {
    icon: <VideoEditingIcon />,
    title: 'Video Editing',
    description: 'Professional video editing to transform your raw footage into compelling stories that captivate your audience.'
  },
  {
    icon: <OperationsIcon />,
    title: 'Operations Manager',
    description: 'Streamlining your business processes and workflows for peak efficiency, so you can focus on the bigger picture.'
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
    profilePic: <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Jane Doe" className="w-16 h-16 rounded-full object-cover" />,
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
    profilePic: <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Aegean Ral Aquino" className="w-16 h-16 rounded-full object-cover" />,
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
    profilePic: <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of John Smith" className="w-16 h-16 rounded-full object-cover" />,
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
    profilePic: <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Emily White" className="w-16 h-16 rounded-full object-cover" />,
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
    profilePic: <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=64&h=64&q=80" alt="Profile picture of Michael Brown" className="w-16 h-16 rounded-full object-cover" />,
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
    imageUrl: 'https://images.unsplash.com/photo-1611175691384-297b86940395?q=80&w=1000&auto=format&fit=crop',
    author: 'Jane Doe',
    authorImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'June 18, 2024',
    category: 'AI & Automation',
  },
  {
    id: 6,
    title: 'Beyond the Inbox: Unlocking the Full Potential of Your VA',
    excerpt: "Your Virtual Assistant can do more than just manage emails. Discover how to leverage their skills for project management, content creation, and strategic planning.",
    imageUrl: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1000&auto=format&fit=crop',
    author: 'Aegean Ral Aquino',
    authorImageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=48&h=48&q=80',
    date: 'June 12, 2024',
    category: 'Virtual Assistants',
  }
];
