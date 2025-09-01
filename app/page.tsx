// TODO: Add SEO meta tags and finalize ARIA/Accessibility passes
'use client'
import React from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { CheckCircle, BarChart2, Timer, Users, Star, ArrowRight } from 'lucide-react'

const testimonials = [
  {
    name: 'Ava Johnson',
    handle: '@ava_theinfluencer',
    text: 'I run ten+ accounts and TotalLink is the only tool that keeps me sane.',
    avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
  },
  {
    name: 'Liam Chen',
    handle: '@liam_grows',
    text: 'Scheduling and analytics in one spot? Game changer for my business.',
    avatar: 'https://randomuser.me/api/portraits/men/29.jpg',
  },
  {
    name: 'Priya Patel',
    handle: '@priyadigital',
    text: "I've tried them all. TotalLink’s dashboard is the fastest and cleanest.",
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  },
]

const faqs = [
  {
    q: 'Is there a free trial available?',
    a: 'Yes! Every new account gets a 14-day free trial – no credit card required.',
  },
  {
    q: 'Which platforms are supported?',
    a: 'TotalLink works with Twitter, Facebook, Instagram, LinkedIn, and more.',
  },
  {
    q: 'Is this safe for my accounts?',
    a: 'We use OAuth and strong encryption – you’re always in control.',
  },
  {
    q: 'Can I cancel anytime?',
    a: 'Absolutely. There are no lock-ins and no hidden fees.',
  },
]

const features = [
  {
    icon: <Users className="w-6 h-6 text-blue-600" aria-hidden="true" />, 
    title: 'Unified Dashboard',
    desc: 'See all your accounts and stats in one place with zero clutter.'
  },
  {
    icon: <CheckCircle className="w-6 h-6 text-blue-600" aria-hidden="true" />, 
    title: 'Cross-Platform Posting',
    desc: 'Post everywhere at once. Reach your audience wherever they are.'
  },
  {
    icon: <BarChart2 className="w-6 h-6 text-blue-600" aria-hidden="true" />, 
    title: 'Advanced Analytics',
    desc: 'Built-in insights to help you grow smarter and faster.'
  },
  {
    icon: <Timer className="w-6 h-6 text-blue-600" aria-hidden="true" />, 
    title: 'Automated Scheduling',
    desc: 'Plan ahead and let TotalLink post for you at optimal times.'
  },
]

export default function LandingPage() {
  return (
    <main className="bg-white dark:bg-[#111827] relative min-h-screen w-full text-gray-900 dark:text-gray-100">
      {/* SEO Meta Tags */}
      <head>
        <title>TotalLink – Master Your Social Media in One Place</title>
        <meta name="description" content="TotalLink unifies social media management, allowing users to control multiple accounts, post across platforms, schedule content, and track engagement—all from a single dashboard." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      {/* Navbar */}
      <header className="sticky top-0 left-0 z-50 w-full bg-white/90 dark:bg-[#111827]/90 backdrop-blur supports-[backdrop-filter]:bg-white/80 border-b border-gray-100 dark:border-gray-800 transition">
        <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16" aria-label="Main navigation">
          <Link href="/" aria-label="TotalLink Home" className="flex items-center gap-2 group">
            <span aria-hidden="true" className="inline-block w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white font-extrabold text-xl shadow-md group-hover:scale-105 transition transform duration-150">TL</span>
            <span className="font-semibold text-lg tracking-tight text-gray-900 dark:text-white">TotalLink</span>
          </Link>
          <div className="flex gap-3 text-sm">
            <Link href="/signin" className="inline-flex items-center justify-center rounded-md px-3 py-1.5 font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-[#222a36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-500 transition">Sign In</Link>
            <Link href="/signup" passHref legacyBehavior>
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow px-5 py-2 text-base rounded-md">Start Free Trial</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="relative overflow-hidden py-16 md:py-28 bg-gradient-to-br from-blue-50 via-blue-100 to-white dark:from-[#111827] dark:via-[#161e31] dark:to-[#1f2937] min-h-[65vh] flex items-center border-b border-gray-100 dark:border-gray-800">
        <div className="absolute inset-0 pointer-events-none z-0">
          {/* Animated Blob Visual Background – Accessible, Hidden from Screen Readers */}
          <svg aria-hidden="true" className="absolute right-[-10vw] top-[-10vw] opacity-30 w-[520px] h-[520px] ", fill="none" viewBox="0 0 640 640"><circle cx="320" cy="320" r="320" fill="url(#hero-blob)" /></svg>
          <svg aria-hidden="true" className="absolute left-[-20vw] bottom-[-12vw] opacity-20 blur-lg w-[400px] h-[400px]" fill="none" viewBox="0 0 512 512"><circle cx="256" cy="256" r="256" fill="url(#hero-blob2)" /></svg>
          <svg className="sr-only">
            <defs>
              <linearGradient id="hero-blob" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#3b82f6" />
                <stop offset="1" stopColor="#a5b4fc" />
              </linearGradient>
              <linearGradient id="hero-blob2" x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#6366f1" />
                <stop offset="1" stopColor="#38bdf8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col items-center md:flex-row gap-10 md:gap-16 px-4 sm:px-8">
          {/* Left hero content */}
          <div className="flex-1 flex flex-col gap-6 md:gap-8 items-center md:items-start text-center md:text-left">
            <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl bg-gradient-to-br from-blue-800 via-blue-500 to-indigo-700 bg-clip-text text-transparent leading-tight tracking-tight">Master Your Social Media<br className="hidden sm:inline" /> in One Place</h1>
            <p className="text-lg sm:text-xl max-w-xl text-gray-700 dark:text-gray-300 font-medium">TotalLink lets you control all your social accounts, post everywhere, and track everything—all in one unified, friendly dashboard.</p>
            <div className="flex gap-3 mt-2">
              <Link href="/signup" passHref legacyBehavior>
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white shadow-lg px-7 py-3 text-lg rounded-md animate-bounce-short focus-visible:outline focus-visible:outline-blue-500 focus-visible:ring focus-visible:ring-blue-100 dark:focus-visible:ring-blue-900">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                </Button>
              </Link>
            </div>
            {/* Social Proof: Avatars */}
            <div className="flex items-center gap-2 mt-5" aria-label="Joined by over 30,000 users">
              {[...Array(5)].map((_,i)=> (
                <Avatar key={i} className="w-8 h-8 border-2 border-white dark:border-[#1f2937] shadow-sm -ml-2 first:ml-0 transition-transform hover:scale-110">
                  <AvatarImage src={`https://randomuser.me/api/portraits/${i%2===0 ? 'men':'women'}/${30+i*7}.jpg`} alt="TotalLink user avatar" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              ))}
              <span className="ml-3 text-gray-500 dark:text-gray-400 text-sm font-medium">30,000+ users joined</span>
            </div>
          </div>

          {/* Hero Visual (Dashboard Mockup) */}
          <div className="flex-1 md:min-w-[360px] md:max-w-md lg:max-w-lg flex justify-center items-center">
            <div className="relative w-full max-w-[390px] rounded-3xl bg-white dark:bg-[#181f2c] border border-gray-200 dark:border-gray-800 shadow-2xl p-6 overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="absolute -top-2 -right-2 text-xs bg-blue-500 text-white px-4 py-1 rounded-full font-bold shadow-sm animate-pulse">LIVE DEMO</div>
              {/* Simple dashboard lines for demo visual */}
              <div className="space-y-2 mt-4">
                <div className="w-3/5 h-3 bg-blue-100 rounded" />
                <div className="w-full h-4 bg-blue-500/90 rounded mb-2" />
                <div className="flex gap-2">
                  <div className="w-1/2 h-3 bg-indigo-200 rounded" />
                  <div className="w-1/4 h-3 bg-blue-200 rounded" />
                </div>
                <div className="h-16 bg-gradient-to-r from-blue-100 via-blue-50 via-45% to-transparent rounded-2xl my-2" />
                <div className="flex gap-2">
                  <div className="w-1/6 h-2 bg-gray-100 rounded" />
                  <div className="w-1/4 h-2 bg-blue-100 rounded" />
                  <div className="w-3/6 h-2 bg-indigo-100 rounded" />
                </div>
                <div className="flex justify-between mt-2">
                  <div className="w-2/5 h-4 bg-blue-300 rounded" />
                  <div className="w-1/5 h-4 bg-indigo-200 rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section id="features" className="py-16 md:py-24 px-4 sm:px-8 max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700 dark:bg-blue-700/20 dark:text-blue-300 uppercase tracking-wide">Why TotalLink?</span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">One Dashboard. Total Control.</h2>
          <p className="mt-3 max-w-3xl mx-auto text-lg text-gray-500 dark:text-gray-300">Unify, schedule, analyze, and grow—all your social power moves in one beautiful platform.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
          {features.map(f => (
            <div key={f.title} className="flex flex-col items-center text-center bg-white dark:bg-[#171e2a] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm p-6 transition-transform hover:-translate-y-1.5 hover:shadow-lg focus-within:shadow-lg group" tabIndex={0} aria-label={f.title}>
              <div className="mb-4">{f.icon}</div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-base font-medium">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SOCIAL PROOF (The "As featured in ...", and Testimonials) */}
      <section className="py-10 px-4 sm:px-8 bg-blue-50 dark:bg-[#182544] border-y border-blue-100 dark:border-blue-900">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <span className="text-sm font-semibold text-blue-600 dark:text-blue-300 tracking-wide uppercase">Trusted by creators, brands, and agencies</span>
        </div>
        <div className="flex flex-col md:flex-row gap-8 md:gap-6 justify-center items-center max-w-5xl mx-auto">
          {testimonials.map((t, idx) => (
            <div key={t.name} className="flex flex-col items-center bg-white dark:bg-[#151f2e] shadow-md border border-gray-100 dark:border-gray-800 rounded-2xl md:min-w-[280px] max-w-[340px] p-6 mx-auto mb-4 md:mb-0 transition-transform hover:-translate-y-1 focus-within:scale-105 group" tabIndex={0}>
              <Avatar className="w-14 h-14 mb-2">
                <AvatarImage src={t.avatar} alt={t.name+" avatar"} />
                <AvatarFallback>{t.name.slice(0,1)}</AvatarFallback>
              </Avatar>
              <div className="font-semibold text-gray-900 dark:text-blue-50">{t.name}</div>
              <div className="text-xs text-blue-600 dark:text-blue-200 font-mono mb-2">{t.handle}</div>
              <div className="text-gray-600 dark:text-gray-300 text-sm ">“{t.text}”</div>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-16 md:py-24 px-4 sm:px-8 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Simple Pricing for Serious Creators</h2>
          <p className="mt-3 text-lg text-gray-500 dark:text-gray-300">The right tools. One friendly price. No contracts or surprises.</p>
        </div>
        {/* Pricing Card */}
        <div className="flex flex-col gap-10 md:flex-row justify-center items-stretch md:items-center md:gap-8">
          <div className="flex-1 bg-white dark:bg-[#161e28] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-md max-w-md mx-auto p-8 flex flex-col items-center text-center">
            <span className="bg-blue-600/10 text-blue-700 dark:bg-blue-700/20 dark:text-blue-300 px-4 py-1.5 rounded-full text-xs font-semibold uppercase mb-4 tracking-wide">Most Popular</span>
            <div className="flex flex-row items-end justify-center mb-3">
              <span className="text-5xl font-extrabold text-blue-600 dark:text-blue-400">$19</span>
              <span className="ml-2 mb-[7px] text-lg text-gray-600 dark:text-gray-300 font-medium">/mo</span>
            </div>
            <div className="mb-6 text-gray-500 dark:text-gray-300 text-[1.08rem]">Unlimited accounts, unlimited posts, analytics, all features included.</div>
            <Link href="/signup" passHref legacyBehavior>
              <Button size="lg" className="w-full text-lg px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md shadow mt-2">Start Your Free Trial</Button>
            </Link>
            <ul className="text-gray-600 dark:text-gray-400 text-sm text-left mt-6 space-y-2 mx-auto max-w-xs">
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />Cancel anytime</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />Everything included</li>
              <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-blue-600" aria-hidden="true" />Email & chat support</li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="py-16 md:py-24 px-4 sm:px-8 max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-1">Frequently Asked Questions</h2>
          <p className="text-lg text-gray-500 dark:text-gray-300">All the details you need about TotalLink in one spot.</p>
        </div>
        <Accordion type="single" collapsible className="w-full rounded-2xl bg-white dark:bg-[#171e2a] border border-gray-100 dark:border-gray-800 shadow-md">
          {faqs.map((f, i) => (
            <AccordionItem value={`faq${i}`} key={i}>
              <AccordionTrigger className="text-lg font-semibold text-left px-6 py-4 focus-visible:ring-blue-500">{f.q}</AccordionTrigger>
              <AccordionContent className="text-base px-6 pb-6 text-gray-700 dark:text-gray-300">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CALL TO ACTION & FOOTER */}
      <footer className="bg-white dark:bg-[#111827] border-t border-gray-100 dark:border-gray-900 px-4 sm:px-8 pt-12 pb-10 mt-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link href="/" className="font-bold text-xl text-blue-700 dark:text-blue-300 tracking-tight">TotalLink</Link>
            <span className="text-sm text-gray-500 dark:text-gray-300">© {new Date().getFullYear()} TotalLink. All rights reserved.</span>
          </div>
          <div className="flex flex-col md:flex-row gap-3 items-center">
            <Link href="/privacy" className="text-gray-500 text-sm hover:text-blue-600 dark:hover:text-blue-300">Privacy Policy</Link>
            <Link href="/terms" className="text-gray-500 text-sm hover:text-blue-600 dark:hover:text-blue-300">Terms</Link>
            <Link href="/signin" className="text-gray-500 text-sm hover:text-blue-600 dark:hover:text-blue-300">Sign In</Link>
            <Link href="/signup" passHref legacyBehavior>
              <Button size="sm" className="ml-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md">Start Free Trial</Button>
            </Link>
          </div>
        </div>
      </footer>
    </main>
  )
}
