"use client";
import React from "react";
import { Button } from "../components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "../components/ui/accordion";
import { Sun, Moon, Instagram, Twitter, Facebook, Linkedin, Youtube, CheckCircle, BarChart2, Calendar, Users } from "lucide-react";
import { useTheme } from "next-themes";

const socialIcons = [
  { icon: Instagram, label: "Instagram" },
  { icon: Twitter, label: "Twitter" },
  { icon: Facebook, label: "Facebook" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: Youtube, label: "YouTube" },
];

const features = [
  {
    icon: <CheckCircle className="text-blue-500 w-6 h-6" aria-hidden="true" />, 
    title: "Manage All Your Accounts",
    desc: "Effortlessly sync and control all your social media in one place."
  },
  {
    icon: <BarChart2 className="text-blue-500 w-6 h-6" aria-hidden="true" />,
    title: "Analytics Dashboard",
    desc: "Insights and analytics across every channel—drive your growth with data."
  },
  {
    icon: <Calendar className="text-blue-500 w-6 h-6" aria-hidden="true" />,
    title: "Schedule & Publish",
    desc: "Plan, schedule, and auto-post content ahead of time."
  },
  {
    icon: <Users className="text-blue-500 w-6 h-6" aria-hidden="true" />,
    title: "Team Collaboration",
    desc: "Invite collaborators and streamline your workflow seamlessly."
  }
];

const testimonials = [
  {
    name: "Ava Nguyen",
    role: "Influencer Marketing Strategist",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    quote: "TotalLink transformed my agency workflow—I can schedule and analyze for every client in one spot. Total gamechanger." 
  },
  {
    name: "Jonas Kline",
    role: "Small Business Owner",
    img: "https://randomuser.me/api/portraits/men/34.jpg",
    quote: "It’s the only platform I actually enjoy using. Setup was fast and their analytics are so clear." 
  },
  {
    name: "Priya Sharma",
    role: "Social Media Director",
    img: "https://randomuser.me/api/portraits/women/82.jpg",
    quote: "Our team works easily across 7 brands, and I love the chat support. Highly recommend for any growing business." 
  }
];

const faqs = [
  {
    q: "Can I try TotalLink for free?",
    a: "Absolutely! Get started instantly with our 14-day free trial—no credit card required."
  },
  {
    q: "Which platforms are supported?",
    a: "Instagram, Twitter, Facebook, LinkedIn, YouTube, with more integrations added regularly."
  },
  {
    q: "Is my data secure?",
    a: "We use bank-grade encryption and never sell your data. Security is our priority."
  },
  {
    q: "Can my whole team use TotalLink?",
    a: "Yes! Every plan supports multiple users and permission levels for smooth team management."
  }
];

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return (
    <button
      aria-label="Toggle dark mode"
      className="rounded-full p-2 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      type="button"
    >
      {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
}

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col font-sans text-gray-900 dark:text-gray-100 bg-white dark:bg-[#1f2937] transition-colors duration-500">
      {/* Navbar */}
      <nav className="flex items-center justify-between py-5 px-4 sm:px-8 lg:px-24 border-b border-gray-100 dark:border-gray-800 bg-white/90 dark:bg-[#111827] backdrop-blur sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 font-bold text-lg tracking-tight text-blue-600">
            <BarChart2 className="w-6 h-6 text-blue-500" aria-hidden="true" />
            TotalLink
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="font-medium" asChild>
            <a href="/signin">Sign in</a>
          </Button>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 transition-colors text-white px-6 py-2 text-base shadow-md" asChild>
            <a href="/signup">Sign up</a>
          </Button>
          <ThemeToggle />
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center gap-12 py-16 px-4 sm:px-8 lg:px-24 bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:from-[#1f2937] dark:via-[#111827] dark:to-[#363a4f] transition-colors duration-500 w-full overflow-hidden">
        <div className="flex-1 max-w-xl z-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-5 text-gray-900 dark:text-white">
            Simplify Your Social—
            <span className="inline-block bg-gradient-to-r from-blue-600 via-blue-400 to-purple-500 text-transparent bg-clip-text">One Dashboard, All Accounts.</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-200 mb-7 max-w-xl">
            TotalLink empowers influencers, small businesses, and social media pros to seamlessly manage, schedule, and analyze all their social channels from one sleek, intuitive platform.
          </p>
          <div className="flex gap-3 mb-6">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold shadow-lg transition-transform transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-blue-500" asChild>
              <a href="/signup">Start Free Trial</a>
            </Button>
          </div>
          <div className="flex gap-4 items-center opacity-90">
            {socialIcons.map(({ icon: Icon, label }, i) => (
              <span key={label} aria-label={label} className="rounded-full bg-white dark:bg-[#222e3c] shadow-md p-2 hover:scale-110 transition-transform inline-flex" title={label}>
                <Icon className="w-5 h-5 text-blue-500" />
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1 w-full md:w-auto flex justify-center relative z-10">
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md aspect-[4/3] rounded-xl bg-white dark:bg-[#1f2537] shadow-2xl border border-blue-100 dark:border-[#232d45] overflow-hidden flex items-center justify-center">
            {/* Dashboard mockup */}
            <div className="flex flex-col w-full h-full p-5 gap-3">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold text-base text-gray-800 dark:text-gray-100">@yourbrand</span>
                <span className="flex gap-1">
                  {socialIcons.slice(0,3).map(({ icon: Icon, label }, i) => (
                    <Icon key={label} className="w-4 h-4 text-blue-400" aria-label={label} title={label} />
                  ))}
                </span>
              </div>
              <div className="rounded-lg bg-blue-50 dark:bg-blue-900/60 w-full h-6 mb-1" />
              <div className="rounded-lg bg-gray-100 dark:bg-gray-700 w-5/6 h-6 mb-1" />
              <div className="flex gap-2 mt-2">
                <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-3 w-1/3 rounded-full animate-pulse" />
                <div className="bg-gradient-to-r from-purple-400 to-blue-300 h-3 w-1/4 rounded-full animate-pulse" />
              </div>
              <Separator className="my-3 bg-blue-100 dark:bg-blue-900/30" />
              <div className="flex gap-2 items-center">
                <Avatar className="w-8 h-8">
                  <AvatarImage src="https://randomuser.me/api/portraits/men/11.jpg" alt="User avatar" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <span className="text-xs text-gray-600 dark:text-gray-400">Scheduled: "New Product Drop Today!"</span>
              </div>
              <div className="flex gap-2 mt-4">
                <Button size="sm" className="bg-blue-600 text-white px-3 py-1 text-xs flex-1">Edit</Button>
                <Button size="sm" className="bg-gray-200 text-gray-900 dark:bg-gray-800 dark:text-gray-100 px-3 py-1 text-xs flex-1">Analytics</Button>
              </div>
            </div>
            {/* Decorative blurred background */}
            <div className="absolute -inset-16 z-0 blur-3xl opacity-40 bg-gradient-to-tr from-blue-400/70 via-purple-500/70 to-blue-100 dark:from-blue-800/70 dark:via-violet-700/60 dark:to-blue-800/30" aria-hidden="true" />
          </div>
        </div>
        {/* Soft gradients overlays */}
        <div className="absolute left-0 -bottom-24 w-2/3 h-56 bg-gradient-to-r from-blue-100 via-purple-100 to-transparent dark:from-blue-950 dark:via-purple-900 dark:to-transparent blur-2xl opacity-50 pointer-events-none" aria-hidden="true" />
      </section>

      {/* Social Proof */}
      <section aria-label="Trusted by" className="py-8 px-4 sm:px-8 lg:px-24 flex flex-col items-center text-gray-600 dark:text-gray-300">
        <span className="uppercase text-xs tracking-wider font-medium mb-2 text-blue-500">TRUSTED BY CREATORS & BRANDS</span>
        <div className="flex flex-wrap gap-6 justify-center items-center">
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://randomuser.me/api/portraits/men/42.jpg" alt="Customer logo" />
            <AvatarFallback>AC</AvatarFallback>
          </Avatar>
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://randomuser.me/api/portraits/women/32.jpg" alt="Customer logo" />
            <AvatarFallback>BK</AvatarFallback>
          </Avatar>
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://randomuser.me/api/portraits/women/77.jpg" alt="Customer logo" />
            <AvatarFallback>CD</AvatarFallback>
          </Avatar>
          <Avatar className="w-10 h-10">
            <AvatarImage src="https://randomuser.me/api/portraits/men/64.jpg" alt="Customer logo" />
            <AvatarFallback>DE</AvatarFallback>
          </Avatar>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="py-12 px-4 sm:px-8 lg:px-24 bg-white dark:bg-[#181e2d] transition-colors duration-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-5 text-gray-900 dark:text-white">All your social—<span className="text-blue-600">simplified</span></h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">Effortlessly manage, schedule, and analyze across platforms with the dashboard built for today’s creators and businesses.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto mt-8">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center gap-3 p-6 rounded-lg bg-gradient-to-br from-blue-50 via-white to-white dark:from-[#1a2438] dark:via-[#262f46] dark:to-[#23263b] shadow hover:scale-105 transition-transform">
              <span className="mb-2">{feature.icon}</span>
              <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-100">{feature.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-base">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials & Reviews */}
      <section aria-label="Testimonials" className="py-14 px-4 sm:px-8 lg:px-24 bg-gradient-to-br from-white via-blue-50 to-blue-100 dark:from-[#24293b] dark:via-[#111827] dark:to-[#363a4f] transition-colors duration-500">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-gray-900 dark:text-white">Why creators love TotalLink</h2>
        </div>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, idx) => (
            <div key={idx} className="flex flex-col items-center bg-white/90 dark:bg-[#181e2c]/80 rounded-xl px-6 py-8 shadow-lg border-t-4 border-blue-500 hover:scale-105 transition-transform">
              <Avatar className="mb-3 w-14 h-14">
                <AvatarImage src={t.img} alt={t.name + " avatar"} />
                <AvatarFallback>{t.name[0]}</AvatarFallback>
              </Avatar>
              <blockquote className="italic text-gray-700 dark:text-gray-200 mb-4">“{t.quote}”</blockquote>
              <span className="font-semibold text-blue-600 text-base">{t.name}</span>
              <span className="text-gray-500 text-sm mt-1">{t.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 px-4 sm:px-8 lg:px-64 max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">FAQ</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">Got questions? We have answers.</p>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, idx) => (
            <AccordionItem value={"faq-" + idx} key={idx}>
              <AccordionTrigger className="text-lg font-medium text-left">{faq.q}</AccordionTrigger>
              <AccordionContent className="text-gray-600 dark:text-gray-200 text-base">{faq.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* Contact / CTA Section */}
      <section className="py-12 px-4 sm:px-8 lg:px-24 flex flex-col md:flex-row items-center gap-8 bg-gradient-to-br from-blue-50 via-blue-100 to-white dark:from-[#151d2a] dark:via-[#202a3c] dark:to-[#1c253c]">
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">Ready to grow your social presence?</h3>
          <p className="text-gray-700 dark:text-gray-200 mb-5 text-lg">Join thousands of creators and brands simplifying their social workflow.</p>
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold transition-transform shadow-lg transform hover:scale-105" asChild>
            <a href="/signup">Start Free Trial</a>
          </Button>
        </div>
        <div className="flex-1 flex justify-center items-center">
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-500 via-blue-300 to-purple-200 dark:from-blue-800 dark:to-purple-800 flex items-center justify-center animate-spin-slow">
            <BarChart2 className="w-16 h-16 text-white opacity-90" aria-hidden="true" />
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-8 px-4 sm:px-8 lg:px-24 text-center text-gray-500 bg-white dark:bg-[#181e2d] border-t border-gray-200 dark:border-gray-800">
        <div className="flex flex-col sm:flex-row items-center justify-between max-w-6xl mx-auto gap-4">
          <span className="font-medium text-blue-600 text-lg flex items-center gap-2"><BarChart2 className="w-5 h-5 text-blue-500" />TotalLink</span>
          <span className="text-sm">© {new Date().getFullYear()} TotalLink. All rights reserved.</span>
          <div className="flex gap-2 items-center justify-center">
            {socialIcons.map(({ icon: Icon, label }) => (
              <a href="#" aria-label={label} title={label} className="p-2 text-gray-400 hover:text-blue-600 transition-colors">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}

export const metadata = {
  title: "TotalLink – Simplify Your Social | One Dashboard, All Accounts.",
  description: "TotalLink empowers influencers, small businesses, and social media pros to seamlessly manage, schedule, and analyze all their social channels from one sleek, intuitive platform.",
  openGraph: {
    title: "TotalLink – Simplify Your Social | One Dashboard, All Accounts.",
    description: "TotalLink: One dashboard to manage and analyze all your social media.",
    type: "website",
    url: "https://totallink.app/",
    images: [{ url: "/og-image.jpg", alt: "TotalLink social dashboard preview" }]
  }
};
