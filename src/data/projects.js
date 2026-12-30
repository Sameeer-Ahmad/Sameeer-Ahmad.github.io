import cashcompass from "../assets/images/projects/cashcompass.webp";
import cashcompassPhone from "../assets/images/projects/cashcompass-phone.webp";
import tripcircle from "../assets/images/projects/tripcircle.webp";
import tripcirclePhone from "../assets/images/projects/tripcircle-phone.webp";
import audioInsight from "../assets/images/projects/audio-insight.webp";
import audioInsightPhone from "../assets/images/projects/audio-insight-phone.webp";
import career360 from "../assets/images/projects/career360.webp";
import career360Phone from "../assets/images/projects/career360-phone.webp";
import theArtline from "../assets/images/projects/the-artline.webp";
import theArtlinePhone from "../assets/images/projects/the-artline-phone.webp";

const projects = [
  {
    name: "CashCompass",
    colors: {
      card: "bg-[#dff0e7] text-[#0a4a37]",
      strip: "bg-white/[0.62]",
      button: "bg-[#0a4a37] text-white",
      frame: "border-[#111]",
    },
    title: "AI-powered personal finance platform",
    about:
      "Expense tracking, budgeting, savings goals and analytics in one responsive app. A Gemini assistant explains spending patterns, while all calculations stay in the application code.",
    tags: [
      "React",
      "TypeScript",
      "Firebase",
      "Firestore",
      "Gemini API",
      "Tailwind CSS",
    ],
    facts: [
      "Serverless API with JWT verification",
      "Server-side validation of AI responses",
      "Per-user daily rate limiting",
    ],
    live: "https://cashcompass-app.vercel.app",
    code: "https://github.com/Sameeer-Ahmad/cashcompass",
    laptop: cashcompass,
    phone: cashcompassPhone,
    phoneEdges: { "--top": "#f1f7f4", "--end": "#ffffff" },
  },
  {
    name: "TripCircle",
    colors: {
      card: "bg-[#fff0c7] text-[#3b2a05]",
      strip: "bg-white/[0.62]",
      button: "bg-[#3b2a05] text-white",
      frame: "border-[#111]",
    },
    title: "Real-time collaborative trip planner",
    about:
      "Shared day plans, maps with driving routes, voting, bookings, packing lists and photo albums in one app. Every change appears live for the whole group.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "MapLibre",
      "Tailwind CSS",
    ],
    facts: [
      "Live updates over WebSockets",
      "Server-side role checks, tested with Jest",
      "Row locking for safe simultaneous edits",
    ],
    live: "https://tripcircle-app.vercel.app",
    code: "https://github.com/Sameeer-Ahmad/tripcircle",
    laptop: tripcircle,
    phone: tripcirclePhone,
    phoneEdges: { "--top": "#ffc845", "--end": "#ffc845" },
  },
  {
    name: "Audio Insight",
    colors: {
      card: "bg-[#bcb4f5] text-[#211a57]",
      strip: "bg-white/[0.62]",
      button: "bg-[#211a57] text-white",
      frame: "border-[#3d3a68]",
    },
    title: "AI audio transcription and analysis platform",
    about:
      "Speech-to-text with speaker diarization, multilingual summaries in 15 languages, and real-time Q&A on any recording.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MySQL",
      "Socket.IO",
      "AssemblyAI",
      "Gemini API",
    ],
    facts: [
      "Real-time Q&A over WebSockets",
      "JWT authentication and protected REST APIs",
      "Automatic fallback between two AI models",
    ],
    live: "https://audio-insight.vercel.app",
    code: "https://github.com/Sameeer-Ahmad/AudioInsight",
    laptop: audioInsight,
    phone: audioInsightPhone,
    phoneEdges: { "--top": "#0c0d10", "--end": "#0c0d10" },
  },
  {
    name: "Career360",
    colors: {
      card: "bg-white text-[#06664b]",
      strip: "bg-[#e9f6f1]",
      button: "bg-[#06664b] text-white",
      frame: "border-[#111]",
    },
    title: "AI job search and application tracker",
    about:
      "Application tracking, resume tailoring, cover letter generation, learning paths and interview scheduling in one connected workspace.",
    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "MongoDB",
      "NextAuth",
      "Gemini API",
      "Groq",
    ],
    facts: [
      "Google OAuth and Calendar API integration",
      "AI job description and skill gap analysis",
      "Groq fallback when Gemini is unavailable",
    ],
    live: "https://career360-tracker.vercel.app",
    code: "https://github.com/Sameeer-Ahmad/career360",
    laptop: career360,
    phone: career360Phone,
    phoneEdges: { "--top": "#fafafb", "--end": "#f9f9fa" },
  },
  {
    name: "The Artline",
    colors: {
      card: "bg-[#f7e4d6] text-[#5a2212]",
      strip: "bg-white/[0.62]",
      button: "bg-[#5a2212] text-white",
      frame: "border-[#111]",
    },
    title: "Online art marketplace",
    about:
      "An e-commerce store for paintings, sculpture, photography and prints, with search, cart, wishlist, reviews, secure checkout and order tracking.",
    tags: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Razorpay",
      "Cloudinary",
    ],
    facts: [
      "Razorpay integration with signature verification",
      "Idempotent payments and automatic stock recovery",
      "Role-based access control",
    ],
    live: "https://the-artline.vercel.app",
    code: "https://github.com/Sameeer-Ahmad/ArtGallary",
    laptop: theArtline,
    phone: theArtlinePhone,
    phoneEdges: { "--top": "#ffffff", "--end": "#f5f1ee" },
  },
];

export default projects;
