import { FaGithub, FaGitlab, FaLinux } from "react-icons/fa";
import {
  SiPostman,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiGithub,
  SiSupabase,
  SiCloudflare,
  SiNginx,
  SiNestjs,
  SiPrisma,
  SiSocketdotio,
  SiSwagger,
  SiTelegram,
  SiShadcnui,
  SiZod,
  SiPwa,
  SiSharp,
  SiLucide,
  SiFastify,
  SiPostgresql,
  SiRedis,
  SiDocker,
  SiFramer,
  SiVitest,
  SiPnpm,
  SiJest,
  SiLetsencrypt,
  SiThreedotjs,
  SiVite,
  SiEslint,
  SiSvg,
} from "react-icons/si";
import { IoLogoCss3 } from "react-icons/io5";
import { GrMysql } from "react-icons/gr";
import { VscVscode } from "react-icons/vsc";
import { FaNodeJs } from "react-icons/fa6";
import { MdAttachEmail, MdOutlineWifiCalling3 } from "react-icons/md";

let searchQuery = "Nhan Quốc Việt là ai";

let encodedQuery = encodeURIComponent(searchQuery);

const chatGPTLink = `https://chatgpt.com/?q=${encodedQuery}`;
const claudeLink = `https://claude.ai/new?q=${encodedQuery}`;
const googleAILink = `https://www.google.com/search?q=${encodedQuery}&udm=50`;

export const AI_DATA = [
  {
    id: 1,
    name: "Hỏi Claude (nhấn Enter để gửi)",
    width: 50,
    path: "/claude-ai-logo.svg",
    link: claudeLink,
  },
  {
    id: 2,
    name: "Hỏi ChatGPT (nhấn Enter để gửi)",
    width: 50,
    path: "/chatgpt-logo.svg",
    link: chatGPTLink,
  },
  {
    id: 3,
    name: "Google AI",
    width: 50,
    path: "/gemini-logo.svg",
    link: googleAILink,
  },
];

export const NAV_LINKS = [
  { name: "TRANG CHỦ", href: "/#hero" },
  { name: "VỀ TÔI", href: "#about" },
  { name: "KỸ NĂNG", href: "#skills" },
  { name: "DỰ ÁN", href: "#projects" },
  { name: "LIÊN HỆ", href: "#contact" },
];

/* --------------------------------------------------Social Links------------------------------------------------------------------- */
export const SOCIAL_LINKS = [
  { icon: FaGithub, href: "https://github.com/phohoccode", name: "Github" },
  {
    icon: MdAttachEmail,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=phodev.test@gmail.com&su=Li%C3%AAn%20h%E1%BB%87%20tuy%E1%BB%83n%20d%E1%BB%A5ng&body=Xin%20ch%C3%A0o%20Nhan%20Qu%E1%BB%91c%20Vi%E1%BB%87t%2C%0A%0AT%C3%B4i%20mu%E1%BB%91n%20trao%20%C4%91%E1%BB%95i%20v%E1%BB%81%20m%E1%BB%99t%20c%C6%A1%20h%E1%BB%99i%20h%E1%BB%A3p%20t%C3%A1c%20c%C3%B9ng%20b%E1%BA%A1n.",
    name: "phodev.test@gmail.com",
  },
  {
    icon: MdOutlineWifiCalling3,
    href: "tel:+84789648381",
    name: "+84 789648381",
  },
];

/* --------------------------------------------------Contact Details------------------------------------------------------------------- */
export const CONTACT_DETAILS_DATA = [
  { label: "EMAIL", href: "phodev.test@gmail.com", icon: MdAttachEmail },
  {
    label: "SỐ ĐIỆN THOẠI",
    href: "+84 789648381",
    icon: MdOutlineWifiCalling3,
  },
  { label: "GITHUB", href: "github.com/phohoccode", icon: FaGithub },
];

/* --------------------------------------------------Tech Stack------------------------------------------------------------------- */
export const SKILLS_DATA = {
  tools: [
    { name: "Docker", color: "#2496ED", icon: SiDocker, isVisible: true },
    { name: "Docker Compose", color: null, icon: null, isVisible: false },
    { name: "Nginx", color: "#009639", icon: SiNginx, isVisible: true },
    { name: "Let's Encrypt", color: "#003A70", icon: SiLetsencrypt, isVisible: true },
    { name: "Cloudflare R2", color: "#F38020", icon: SiCloudflare, isVisible: true },
    { name: "pnpm Monorepo", color: "#F69220", icon: SiPnpm, isVisible: true },
    { name: "Vitest", color: "#6E9F18", icon: SiVitest, isVisible: true },
    { name: "Jest", color: "#C21325", icon: SiJest, isVisible: true },
    { name: "Playwright", color: null, icon: null, isVisible: false },
    { name: "Vite", color: "#646CFF", icon: SiVite, isVisible: true },
    { name: "Linux (VPS)", color: "#FFFFFF", icon: FaLinux, isVisible: true },
    { name: "GitHub", color: "#FFFFFF", icon: SiGithub, isVisible: true },
    { name: "VS Code", color: "#007ACC", icon: VscVscode, isVisible: true },
    { name: "Postman", color: "#FF6C37", icon: SiPostman, isVisible: true },
  ],
  techStack: [
    {
      name: "Next.js",
      color: "#FFF",
      type: "Frontend",
      icon: SiNextdotjs,
      isVisible: true,
    },
    {
      name: "React",
      color: "#61DAFB",
      type: "Frontend",
      icon: SiReact,
      isVisible: true,
    },
    {
      name: "TypeScript",
      color: "#3178C6",
      type: "Frontend",
      icon: SiTypescript,
      isVisible: true,
    },
    {
      name: "Tailwind CSS",
      color: "#06B6D4",
      type: "Frontend",
      icon: SiTailwindcss,
      isVisible: true,
    },
    {
      name: "shadcn/ui",
      color: "#FFFFFF",
      type: "Frontend",
      icon: SiShadcnui,
      isVisible: true,
    },
    {
      name: "Lucide React",
      color: "#F56565",
      type: "Frontend",
      icon: SiLucide,
      isVisible: true,
    },
    {
      name: "Framer Motion",
      color: "#0055FF",
      type: "Frontend",
      icon: SiFramer,
      isVisible: true,
    },
    {
      name: "Three.js",
      color: "#FFFFFF",
      type: "Frontend",
      icon: SiThreedotjs,
      isVisible: true,
    },
    {
      name: "PWA",
      color: "#5A0FC8",
      type: "Frontend",
      icon: SiPwa,
      isVisible: true,
    },
    {
      name: "Node.js",
      color: "#339933",
      type: "Backend",
      icon: FaNodeJs,
      isVisible: true,
    },
    {
      name: "NestJS",
      color: "#E0234E",
      type: "Backend",
      icon: SiNestjs,
      isVisible: true,
    },
    {
      name: "Fastify",
      color: "#FFFFFF",
      type: "Backend",
      icon: SiFastify,
      isVisible: true,
    },
    {
      name: "PostgreSQL",
      color: "#4169E1",
      type: "Backend",
      icon: SiPostgresql,
      isVisible: true,
    },
    {
      name: "MySQL",
      color: "#00758F",
      type: "Backend",
      icon: GrMysql,
      isVisible: true,
    },
    {
      name: "Prisma",
      color: "#FFFFFF",
      type: "Backend",
      icon: SiPrisma,
      isVisible: true,
    },
    {
      name: "Supabase",
      color: "#3ECF8E",
      type: "Backend",
      icon: SiSupabase,
      isVisible: true,
    },
    {
      name: "Redis",
      color: "#DC382D",
      type: "Backend",
      icon: SiRedis,
      isVisible: true,
    },
    {
      name: "Socket.IO",
      color: "#FFFFFF",
      type: "Backend",
      icon: SiSocketdotio,
      isVisible: true,
    },
    {
      name: "Zod",
      color: "#3E67B1",
      type: "Backend",
      icon: SiZod,
      isVisible: true,
    },
    {
      name: "grammY (Telegram Bot)",
      color: "#26A5E4",
      type: "Backend",
      icon: SiTelegram,
      isVisible: true,
    },
    {
      name: "Swagger (OpenAPI)",
      color: "#85EA2D",
      type: "Backend",
      icon: SiSwagger,
      isVisible: true,
    },
    {
      name: "Sharp",
      color: "#99CC00",
      type: "Backend",
      icon: SiSharp,
      isVisible: true,
    },
    {
      name: "Jest",
      color: "#C21325",
      type: "Backend",
      icon: SiJest,
      isVisible: false,
    },
  ],
};

export const PROFICIENCY_DATA = [
  { name: "React.js / Next.js", percentage: 86 },
  { name: "Node.js / NestJS / Fastify", percentage: 86 },
  { name: "PostgreSQL / MySQL / Prisma", percentage: 84 },
  { name: "Tailwind CSS", percentage: 85 },
  { name: "TypeScript", percentage: 82 },
  { name: "Docker / Nginx / DevOps", percentage: 75 },
  { name: "Tối ưu hóa SEO", percentage: 78 },
];

export const SERVICE_INTEGRATIONS_DATA = [
  { id: 1, name: "Mã hóa dữ liệu (AES-256-GCM / bcrypt / HMAC)" },
  { id: 2, name: "Xác thực JWT / Passport / OAuth2 / OIDC" },
  { id: 3, name: "Supabase Auth & Realtime" },
  { id: 4, name: "Google / Zalo OAuth" },
  { id: 5, name: "RESTful API & Webhook / Idempotency" },
  { id: 6, name: "Cloudflare R2 (AWS SDK S3)" },
  { id: 7, name: "payOS & VietQR (NAPAS 247)" },
  { id: 8, name: "Web Push (VAPID) & Firebase FCM" },
  { id: 9, name: "OpenAI SDK" },
  { id: 10, name: "Zalo Mini App & Meta Messenger" },
  { id: 11, name: "Telegram Bot API (grammY)" },
  { id: 12, name: "Nodemailer (SMTP) & Web Audio" },
  { id: 13, name: "In nhiệt ESC/POS" },
  { id: 14, name: "SumiStore / CanBoSo / Vuavia API" },
];

/* --------------------------------------------------Project  Details------------------------------------------------------------------- */
export const PROJECTS_DATA = [
  {
    no: "01",
    bannerName: "PHODEV",
    name: "PHODEV — MARKETPLACE MÃ NGUỒN",
    category: "Full Stack · NestJS & Next.js",
    timeline: "2026 - Đang nâng cấp",
    description:
      "Marketplace mua bán source code, template và UI kits xây dựng với NestJS, Next.js, React 19, MySQL (Prisma), Socket.IO, payOS, Cloudflare R2, Swagger, Google OAuth, Zalo/Messenger/Telegram & OpenAI.",
    hashtags: ["https://phodev.xyz"],
    image: "https://phodev.xyz/images/android-chrome-512x512.png",
    skills: [
      { name: "Next.js (App Router)", color: "#FFFFFF", icon: SiNextdotjs },
      { name: "React 19", color: "#61DAFB", icon: SiReact },
      { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
      { name: "Tailwind CSS", color: "#06B6D4", icon: SiTailwindcss },
      { name: "NestJS", color: "#E0234E", icon: SiNestjs },
      { name: "Node.js 22", color: "#339933", icon: FaNodeJs },
      { name: "MySQL", color: "#00758F", icon: GrMysql },
      { name: "Prisma", color: "#FFFFFF", icon: SiPrisma },
      { name: "Socket.IO", color: "#FFFFFF", icon: SiSocketdotio },
      { name: "Cloudflare R2", color: "#F38020", icon: SiCloudflare },
      { name: "Swagger (OpenAPI)", color: "#85EA2D", icon: SiSwagger },
      { name: "Telegram Bot API", color: "#26A5E4", icon: SiTelegram },
    ],
    github: null,
    live: "https://phodev.xyz/",
  },
  {
    no: "02",
    bannerName: "PhoStore",
    name: "PHOSTORE — PHÂN PHỐI TÀI NGUYÊN SỐ",
    category: "Full Stack · Fastify & Next.js 15",
    timeline: "2026 - Đang vận hành",
    description:
      "Nền tảng phân phối tài nguyên số & đồng bộ Telegram/Website xây dựng với pnpm workspace, Next.js 15, React 18, TypeScript, Tailwind CSS, Fastify, grammY, PostgreSQL 16, Redis 7, Supabase Auth, payOS, Vitest, Playwright, Docker & Nginx.",
    hashtags: ["https://phostore.shop"],
    image: "https://phostore.shop/icons/icon-192x192.png",
    skills: [
      { name: "Next.js 15", color: "#FFFFFF", icon: SiNextdotjs },
      { name: "React 18", color: "#61DAFB", icon: SiReact },
      { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
      { name: "Tailwind CSS", color: "#06B6D4", icon: SiTailwindcss },
      { name: "Framer Motion", color: "#0055FF", icon: SiFramer },
      { name: "Fastify", color: "#FFFFFF", icon: SiFastify },
      { name: "Node.js", color: "#339933", icon: FaNodeJs },
      { name: "PostgreSQL 16", color: "#4169E1", icon: SiPostgresql },
      { name: "Redis 7", color: "#DC382D", icon: SiRedis },
      { name: "Supabase Auth", color: "#3ECF8E", icon: SiSupabase },
      { name: "grammY (Telegram Bot)", color: "#26A5E4", icon: SiTelegram },
      { name: "Docker & Compose", color: "#2496ED", icon: SiDocker },
      { name: "Nginx", color: "#009639", icon: SiNginx },
      { name: "Vitest", color: "#6E9F18", icon: SiVitest },
      { name: "pnpm workspace", color: "#F69220", icon: SiPnpm },
    ],
    github: null,
    live: "https://phostore.shop/",
  },
  {
    no: "03",
    bannerName: "Phở Việt",
    name: "PHỞ VIỆT — ĐẶT MÓN BẰNG QR",
    category: "Ứng Dụng Web F&B · PWA",
    timeline: "2026 - Đang vận hành",
    description:
      "Hệ thống đặt món bằng mã QR tại bàn & mang đi xây dựng với Next.js (App Router), React, TypeScript, Node.js, Tailwind CSS, shadcn/ui, Zod, Sharp, QRCode, Service Worker (PWA) và Web Audio.",
    hashtags: ["https://phoviet.work"],
    image: "https://phoviet.work/social/share-1200x630.png",
    skills: [
      { name: "Next.js (App Router)", color: "#FFFFFF", icon: SiNextdotjs },
      { name: "React", color: "#61DAFB", icon: SiReact },
      { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
      { name: "Node.js", color: "#339933", icon: FaNodeJs },
      { name: "Tailwind CSS", color: "#06B6D4", icon: SiTailwindcss },
      { name: "shadcn/ui", color: "#FFFFFF", icon: SiShadcnui },
      { name: "Lucide React", color: "#F56565", icon: SiLucide },
      { name: "Zod", color: "#3E67B1", icon: SiZod },
      { name: "Sharp", color: "#99CC00", icon: SiSharp },
      { name: "Service Worker (PWA)", color: "#5A0FC8", icon: SiPwa },
    ],
    github: null,
    live: "https://phoviet.work/",
  },
  {
    no: "04",
    bannerName: "Birthday 3D",
    name: "HAPPY BIRTHDAY — 3D INTERACTIVE",
    category: "3D Web · Vinext & Three.js",
    timeline: "Tháng 09/2026",
    description:
      "Trang web chúc mừng sinh nhật 3D tương tác xây dựng với React, Vinext (Next.js trên Vite), TypeScript, Node.js, Tailwind CSS, shadcn/ui, Base UI, Three.js (R3F/Drei), Framer Motion, Recharts, Embla Carousel, Supabase (PostgreSQL), Cloudflare Workers (Wrangler), Oxlint & Oxfmt.",
    hashtags: ["https://birthday-midnight-wish.phophoccode.chatgpt.site"],
    image: null,
    skills: [
      { name: "Three.js (R3F / Drei)", color: "#FFFFFF", icon: SiThreedotjs },
      { name: "React", color: "#61DAFB", icon: SiReact },
      { name: "Vinext (Next.js)", color: "#FFFFFF", icon: SiNextdotjs },
      { name: "Vite", color: "#646CFF", icon: SiVite },
      { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
      { name: "Node.js", color: "#339933", icon: FaNodeJs },
      { name: "Tailwind CSS", color: "#06B6D4", icon: SiTailwindcss },
      { name: "shadcn/ui & Base UI", color: "#FFFFFF", icon: SiShadcnui },
      { name: "Lucide React", color: "#F56565", icon: SiLucide },
      { name: "Framer Motion", color: "#0055FF", icon: SiFramer },
      { name: "Supabase (PostgreSQL)", color: "#3ECF8E", icon: SiSupabase },
      { name: "PostgreSQL", color: "#4169E1", icon: SiPostgresql },
      { name: "Cloudflare Workers & Wrangler", color: "#F38020", icon: SiCloudflare },
    ],
    github: "https://github.com/phohoccode/happy-birthday-threejs",
    live: "https://birthday-midnight-wish.phophoccode.chatgpt.site/",
  },
  {
    no: "05",
    bannerName: "October 20",
    name: "OCTOBER 20 — THIỆP QUÀ TẶNG 20/10",
    category: "Web Tương Tác · Next.js Static Export",
    timeline: "Tháng 10/2026",
    description:
      "Thiệp chúc mừng và trải nghiệm mở hộp quà tương tác nhân ngày Phụ nữ Việt Nam 20/10, xây dựng với Next.js (App Router, Static Export), React, TypeScript, CSS Animations, SVG, Node.js, Playwright và ESLint.",
    hashtags: ["https://lgtcute.berryjam19.chatgpt.site"],
    image: null,
    skills: [
      { name: "Next.js (App Router, Static Export)", color: "#FFFFFF", icon: SiNextdotjs },
      { name: "React", color: "#61DAFB", icon: SiReact },
      { name: "TypeScript", color: "#3178C6", icon: SiTypescript },
      { name: "CSS (CSS Animations)", color: "#2965F1", icon: IoLogoCss3 },
      { name: "SVG", color: "#FFB13B", icon: SiSvg },
      { name: "Node.js", color: "#339933", icon: FaNodeJs },
      { name: "ESLint", color: "#4B32C3", icon: SiEslint },
    ],
    github: "https://github.com/phohoccode/october-20",
    live: "https://lgtcute.berryjam19.chatgpt.site",
  },
];

/* --------------------------------------------------Counting Details------------------------------------------------------------------- */
export const PROJECT_COUNT = PROJECTS_DATA.length;
export const FREELANCE_PROJECT_COUNT = 3;

export const GITHUB_USERNAME = "phohoccode";
export const GITHUB_REPO_COUNT = 64;

export const CODING_PROFILE_DATA = [
  { key: "githubRepos", title: "GITHUB REPO", count: GITHUB_REPO_COUNT },
  { key: "totalProjects", title: "TỔNG DỰ ÁN", count: PROJECT_COUNT },
  { key: "freelanceProjects", title: "DỰ ÁN FREELANCE", count: FREELANCE_PROJECT_COUNT },
];

export const TESTIMONIALS_DATA = [];

/* --------------------------------------------------FAQ Details------------------------------------------------------------------- */
export const FAQ_DATA = [
  {
    q: "Bạn có thể nhận việc ngay không?",
    a: "Có. Tôi sẵn sàng bắt đầu làm việc ngay và cởi mở với các cơ hội toàn thời gian.",
  },
  {
    q: "Bạn chuyên sâu về những công nghệ nào?",
    a: "Tôi làm việc chủ yếu với React.js, Next.js, Node.js, Express.js, MongoDB, TypeScript, JavaScript, Tailwind CSS và REST API.",
  },
  {
    q: "Bạn đã có kinh nghiệm thực tế chưa?",
    a: "Có. Tôi đã hoàn thành kỳ thực tập 6 tháng ở vị trí Lập trình viên MERN Stack và thực hiện nhiều dự án freelance cho khách hàng.",
  },
  {
    q: "Bạn đang tìm kiếm vị trí công việc nào?",
    a: "Tôi hướng tới các vị trí Frontend Developer, Backend Developer, React Developer, MERN Stack Developer hoặc Full Stack Developer.",
  },
  {
    q: "Bạn có thể làm việc với mã nguồn có sẵn (codebase cũ) không?",
    a: "Có. Tôi sẵn sàng dành thời gian tìm hiểu cấu trúc dự án hiện tại, nắm bắt quy trình để sửa lỗi và phát triển tính năng mới.",
  },
  {
    q: "Tại sao doanh nghiệp nên tuyển dụng bạn?",
    a: "Tôi chú trọng viết code sạch, dễ bảo trì, xây dựng giao diện responsive và mang lại giải pháp full-stack thực tế. Tôi ham học hỏi, thích nghi nhanh và đóng góp hiệu quả ngay từ ngày đầu.",
  },
  {
    q: "Làm thế nào để liên hệ với bạn?",
    a: (
      <>
        Bạn có thể liên hệ qua{" "}
        <a href="#contact" className="text-lime-400 hover:underline">
          Biểu mẫu liên hệ
        </a>{" "}
        hoặc email. Tôi thường phản hồi trong vòng 24 giờ.
      </>
    ),
  },
];
