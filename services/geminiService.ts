import type { KnowledgeEntry } from '../types';

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // General Greetings
  {
    keywords: ['hello', 'hi', 'hey'],
    answer: "Hello! How can I help you with your virtual needs today?",
  },
  // Mission and Vision
  {
    keywords: ['mission', 'goal', 'empower'],
    answer: "At Operis Virtual Assistant, we empower businesses by providing top-tier virtual assistant services that enhance productivity, streamline operations, and foster professional growth. Our goal is to deliver efficient, reliable, and innovative solutions tailored to meet our clients’ unique needs, allowing them to focus on what truly matters—scaling their success.",
  },
  {
    keywords: ['vision', 'future', 'leading'],
    answer: "To become the leading global virtual assistant agency, recognized for excellence, professionalism, and unparalleled service. We strive to revolutionize remote business support by integrating cutting-edge technology with human expertise, ensuring seamless collaboration and efficiency for businesses worldwide.",
  },
  // About & What VAs Do
  {
    keywords: ['about operis', 'tell me about you', 'what is operis', 'one-stop-shop'],
    answer: "We are a one-stop-shop Virtual Assistant agency designed to buy back your time with trained and skilled remote assistants. Operis provides tech-savvy VAs who build workflows, automate processes, and scale your business with AI, helping you work less and earn more!"
  },
  {
    keywords: ['what is a virtual assistant', 'what is a va', 'define virtual assistant', 'va meaning'],
    answer: "A Virtual Assistant, or VA, is a remote professional who provides administrative, technical, or creative assistance to clients. At Operis, our VAs are tech-savvy experts who handle tasks like email management, scheduling, social media, and more, allowing you to focus on growing your business."
  },
  {
    keywords: ['what can a va do', 'tasks', 'handle', 'manage', 'assistant do', 'assistant help', 'inbox', 'calendar', 'scheduling', 'admin', 'repetitive work'],
    answer: "Your dedicated Operis Virtual Assistant will seamlessly integrate into your workflow, managing everything from your inbox, calendar, and daily tasks to creative support and research. They are trained to handle repetitive work like email management, data entry, and scheduling, adapting to your unique needs and systems so you can focus on the bigger picture."
  },
  {
    keywords: ['benefits', 'why should i hire', 'productivity', 'efficiency', 'goals', 'priorities'],
    answer: "By delegating to an Operis VA, you get a clear view of your top goals and priorities, which boosts productivity and efficiency. You can say goodbye to repetitive work and focus on what truly matters—scaling your success."
  },
  // Services
  {
    keywords: ['service', 'what do you do', 'offer'],
    answer: "We offer a range of services including Social Media Content, Website & Course Creation, Marketing & Branding, Property Management, Bookkeeping, Video Editing, and high-level Operations Manager and Chief Marketing Officer support. What can I tell you more about?",
  },
  {
    keywords: ['social media'],
    answer: "We create and manage engaging content to grow your brand's online presence and connect with your audience."
  },
  {
    keywords: ['website', 'course'],
    answer: "We build stunning websites and comprehensive online courses to help you establish a strong digital platform."
  },
  {
    keywords: ['marketing', 'branding'],
    answer: "Our team uses data-driven strategies to define your brand, reach your target market, and accelerate growth."
  },
  // Process
  {
    keywords: ['how it works', 'process', 'steps'],
    answer: 'Our process is simple: 1. Subscribe to a plan. 2. Submit unlimited requests. 3. We build your solution. 4. We test and optimize. 5. You become an industry leader with your new automated systems!'
  },
  // Cost & Pricing
  {
    keywords: ['price', 'cost', 'pricing', 'how much'],
    answer: "We offer flexible packages based on hours, workload, and business needs. For a custom quote that fits your goals, please fill out our contact form or the 'Hire a VA' form to book a free consultation with an expert."
  },
  // VA related questions from FAQ
  {
    keywords: ['how long', 'time', 'get a va'],
    answer: "We can match you with a perfect-fit Virtual Assistant in just 7-10 days—no long, drawn-out hiring process!"
  },
  {
    keywords: ['fit', 'match', 'guarantee'],
    answer: "We offer a 6-month Perfect Hire Guarantee. If your VA isn't the right fit, we'll work to find you the best match."
  },
  {
    keywords: ['delegation hub', 'hub'],
    answer: "The Delegation Hub is a client-exclusive bonus packed with done-for-you SOPs, email scripts, task templates, and more to help you delegate tasks efficiently."
  },
  {
    keywords: ['communicate', 'communication', 'talk'],
    answer: "You can communicate with your VA using your preferred tools, including email, Slack, Trello, Notion, Asana, and Zoom."
  },
  {
    keywords: ['never hired', 'first time', 'new to va'],
    answer: "No problem at all! Our team guides you through the entire process, from hiring to delegation. Our Delegation Hub also has guides and checklists to make onboarding simple."
  },
];

const FALLBACK_ANSWER = "I'm not sure I understand. Can you please rephrase your question? For more detailed inquiries, feel free to fill out the contact form on our website to speak with an expert.";

export const getBotResponse = async (userMessage: string): Promise<string> => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Sanitize the user message for more reliable matching by removing punctuation
      // and converting to lowercase. This helps match "cost?" with the keyword "cost".
      const sanitizedMessage = userMessage.toLowerCase().replace(/[^\w\s-]/g, '');

      const entry = KNOWLEDGE_BASE.find(entry =>
        entry.keywords.some(keyword => {
          // It's good practice to sanitize the keyword in the same way,
          // although our current keywords are already clean.
          const sanitizedKeyword = keyword.toLowerCase().replace(/[^\w\s-]/g, '');
          
          // Escape any special regex characters from the keyword to be safe.
          const escapedKeyword = sanitizedKeyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
          
          // Use word boundaries to ensure we match whole words/phrases.
          const regex = new RegExp(`\\b${escapedKeyword}\\b`);
          
          return regex.test(sanitizedMessage);
        })
      );
      
      resolve(entry ? entry.answer : FALLBACK_ANSWER);
    }, 500);
  });
};