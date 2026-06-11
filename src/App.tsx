import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  Landmark,
  ShieldCheck,
  ScanFace,
  Layers,
  ArrowDownToLine,
  Banknote,
  UserPlus,
  Send,
  FileCheck,
  Fingerprint,
  ReceiptText,
  ClipboardCheck,
  Clock3,
  LayoutGrid,
  Headphones,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  BadgeCheck,
  IndianRupee,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

function useLenis() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.18,
      smoothWheel: true,
    });
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);
}

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] as const } }
};

const staggerParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.05 } }
};

function Counter({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inViewRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(inViewRef, { once: true, margin: "-40px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const obj = { v: 0 };
    gsap.to(obj, {
      v: value,
      duration: 1.45,
      ease: "power3.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = obj.v.toFixed(decimals);
      },
    });
  }, [inView, value, decimals]);

  return (
    <span ref={inViewRef}>
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

function TopNav() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#services", label: "Services" },
    { href: "#sbi", label: "SBI Help" },
    { href: "#csc", label: "CSC Network" },
    { href: "#process", label: "Process" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-[70]">
      <div className="border-b border-slate-200/90 bg-white/84 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 md:px-8 lg:px-10 h-[76px]">
          <a href="#top" className="flex items-center gap-3.5">
            <div className="relative">
              <div className="flex h-11 w-11 items-center justify-center rounded-[13px] bg-navy shadow-soft ring-1 ring-[#0a2f75]">
                <Landmark className="h-[22px] w-[22px] text-white" strokeWidth={2.15} />
              </div>
              <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber ring-[3px] ring-white" />
            </div>
            <div className="leading-tight">
              <div className="text-[20px] font-[700] tracking-[-0.014em] text-ink">CSC ID</div>
              <div className="text-[11.8px] text-slate-600 -mt-[1px] font-medium">Digital Banking & Citizen Services</div>
            </div>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-[14.7px] font-[550] text-slate-600 hover:text-ink transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center rounded-full bg-navy px-4.5 py-2.5 text-[13.8px] font-semibold text-white shadow-soft hover:bg-navy-700 transition"
            >
              Visit Center
            </a>
            <button
              onClick={() => setOpen(!open)}
              aria-label="Menu"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-slate-200 bg-white/95 backdrop-blur-xl">
            <div className="px-5 py-4 space-y-[13px] max-w-7xl mx-auto">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-1 text-[15.5px] font-[550] text-slate-700"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex rounded-full bg-navy px-4 py-2.5 text-[14px] font-semibold text-white"
              >
                Visit Center
              </a>
            </div>
          </div>
        )}
      </div>
      <div className="h-[3px] w-full bg-gradient-to-r from-navy via-blue to-amber" />
    </header>
  );
}

function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 105]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 35]);

  return (
    <section id="top" ref={heroRef} className="relative isolate min-h-[100svh] flex items-center overflow-hidden bg-[#0a2052]">
      {/* Background */}
      <motion.div style={{ y: yBg }} className="absolute inset-0">
        <motion.img
          initial={{ scale: 1.12 }}
          animate={{ scale: 1.0 }}
          transition={{ duration: 6.5, ease: [0.22, 1, 0.36, 1] }}
          src="/images/hero-banking.jpg"
          alt="Digital banking service center in India"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#081b46]/76" />
        <div className="absolute inset-0 bg-[radial-gradient(1100px_660px_at_66%_42%,rgba(21,101,192,0.26),transparent_60%),linear-gradient(180deg,rgba(5,19,52,0.24)_0%,rgba(4,17,46,0.47)_100%)]" />
        <div className="absolute inset-0 opacity-[0.16]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.55) 1px, transparent 1px)", backgroundSize: "24px 24px" }} />
      </motion.div>

      {/* Floating tiny particles */}
      <div className="pointer-events-none absolute inset-0">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/32"
            style={{ left: `${9 + i * 8.9}%`, top: `${18 + (i % 4) * 18}%` }}
            animate={{ y: [0, -18, 0], opacity: [0.35, 0.75, 0.35] }}
            transition={{ duration: 4.7 + i * 0.31, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div style={{ y: yContent }} className="relative w-full">
        <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 pt-[118px] pb-20 md:pb-24">
          <div className="grid lg:grid-cols-[1.28fr_0.72fr] gap-14 lg:gap-10 items-center">
            <div>
              <motion.div
                initial="hidden"
                animate="show"
                variants={staggerParent}
                className="max-w-[775px]"
              >
                <motion.div variants={fadeUp} className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.070] px-3.5 py-2 text-[11.9px] font-[600] tracking-wide text-blue-100 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber" />
                  MeitY Registered • Bank BC Partner • SBI Facilitation Desk
                </motion.div>

                <motion.h1 variants={fadeUp} className="display text-[46px] leading-[0.98] tracking-[-0.022em] text-white sm:text-[64px] lg:text-[76px]">
                  Your Trusted Partner
                  <br />
                  For Digital Banking
                  <br />
                  <span className="text-[#ffbe62]">& Citizen Services</span>
                </motion.h1>

                <motion.p variants={fadeUp} className="mt-[22px] max-w-[610px] text-[17.5px] md:text-[18.6px] leading-relaxed text-[#cdd8ef]">
                  Access Banking, Government Documentation, Registrations, and Financial Services — through one reliable, secure service center built for everyday India.
                </motion.p>

                <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3.5">
                  <a href="#services" className="inline-flex items-center gap-2 rounded-full bg-amber px-[22px] py-[13.5px] text-[15.2px] font-[700] text-[#1b1306] shadow-ember transition hover:brightness-[1.03]">
                    Explore Services <ArrowRight size={18} />
                  </a>
                  <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/28 bg-white/[0.05] px-[22px] py-[13.5px] text-[15.2px] font-[650] text-white backdrop-blur hover:bg-white/[0.10] transition">
                    Contact Us
                  </a>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-x-9 gap-y-3 text-[13.7px] text-[#c2cfe7]">
                  <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-[#ffbd63]" /> Biometric AEPS Secure</span>
                  <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-[#ffbd63]" /> Transparent Fees</span>
                  <span className="flex items-center gap-2"><BadgeCheck size={16} className="text-[#ffbd63]" /> Hindi / English Support</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Right info card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.72 } }}
              className="lg:justify-self-end w-full max-w-[440px]"
            >
              <div className="relative rounded-[28px] border border-white/14 bg-white/[0.078] p-[22px] sm:p-7 backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.34)]">
                <div className="absolute -top-3 -right-3 rounded-full bg-amber px-3 py-[7px] text-[11.5px] font-[750] text-[#201201] shadow-ember">Live Center</div>
                <div className="text-[13px] font-[620] text-[#d3dbed]">CSC ID Service Desk</div>
                <div className="mt-1 text-[12.8px] text-[#b5c3de]">Janakpuri • Delhi NCR</div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/[0.065] border border-white/10 p-4">
                    <div className="text-[11.3px] text-[#b9c7e3]">Citizens served</div>
                    <div className="display mt-1 text-[30px] text-white"><Counter value={2430} suffix="+" /></div>
                    <div className="text-[11.5px] text-[#a9b9d9]">this month</div>
                  </div>
                  <div className="rounded-2xl bg-white/[0.065] border border-white/10 p-4">
                    <div className="text-[11.3px] text-[#b9c7e3]">Avg. processing</div>
                    <div className="display mt-1 text-[30px] text-white"><Counter value={12} />m</div>
                    <div className="text-[11.5px] text-[#a9b9d9]">per service</div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.048] px-4 py-3.5">
                  <div className="flex items-center justify-between text-[13.2px]">
                    <span className="text-[#c7d3e8]">AEPS Success Rate</span>
                    <span className="font-[700] text-white">99.2%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/15 overflow-hidden">
                    <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-amber to-[#ffc96b]" />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 text-[11.6px] font-[600] text-[#d1dbef]">
                  <span className="rounded-full bg-white/[0.08] border border-white/10 px-3 py-1.5">AEPS</span>
                  <span className="rounded-full bg-white/[0.08] border border-white/10 px-3 py-1.5">DMT</span>
                  <span className="rounded-full bg-white/[0.08] border border-white/10 px-3 py-1.5">Aadhaar</span>
                  <span className="rounded-full bg-white/[0.08] border border-white/10 px-3 py-1.5">PAN</span>
                  <span className="rounded-full bg-white/[0.08] border border-white/10 px-3 py-1.5">BillPay</span>
                </div>

                <div className="mt-5 grid grid-cols-3 text-center text-[11.9px] text-[#b7c5e0] border-t border-white/10 pt-4">
                  <div><div className="font-[700] text-white">Mon–Sat</div>9am–7pm</div>
                  <div><div className="font-[700] text-white">UPI</div>Accepted</div>
                  <div><div className="font-[700] text-white">Receipt</div>Instant</div>
                </div>
              </div>

              <div className="mt-3 text-center text-[12.2px] text-[#a9b9d9]">
                Walk-in • No appointment needed • Assisted filing
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

    </section>
  );
}

function OverviewCards() {
  const cards = [
    {
      icon: Landmark,
      title: "Bank BC Services",
      desc: "AEPS cash withdrawal & deposit, balance check, mini statement, and assisted banking for all major banks.",
      stat: 99.2,
      statLabel: "AEPS success rate",
      suffix: "%",
      decimals: 1,
      image: "/images/bank_bc.png",
    },
    {
      icon: ShieldCheck,
      title: "SBI Assistance Desk",
      desc: "Account opening guidance, KYC support, passbook printing coordination, and form assistance at our SBI desk.",
      stat: 1280,
      statLabel: "Citizens helped / mo",
      suffix: "+",
      decimals: 0,
      image: "/images/sbi_assistance.png",
    },
    {
      icon: ScanFace,
      title: "CSC Digital Services",
      desc: "Aadhaar update guidance, PAN assistance, DigiLocker, and full government portal facilitation.",
      stat: 42,
      statLabel: "Citizen services",
      suffix: "+",
      decimals: 0,
      image: "/images/csc_digital.png",
    },
    {
      icon: Layers,
      title: "Financial & Citizen Support",
      desc: "Money transfer (DMT), bill payments, insurance premiums, online registrations, scholarships.",
      stat: 12,
      statLabel: "min avg. time",
      suffix: "",
      decimals: 0,
      image: "/images/financial_support.png",
    },
  ];

  return (
    <section className="bg-white relative">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 py-[86px] md:py-[108px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          variants={staggerParent}
          className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <motion.div variants={fadeUp}>
            <div className="text-[12.6px] font-[720] tracking-wider text-blue uppercase">Trusted Service Network</div>
            <h2 className="display text-[34px] sm:text-[44px] md:text-[50px] text-ink leading-[1.04] mt-2">
              Banking & Digital<br />Services Overview
            </h2>
          </motion.div>
          <motion.p variants={fadeUp} className="text-[16.6px] leading-relaxed text-slate-600 max-w-[480px]">
            One verified counter for your everyday financial and citizen service needs — secure, assisted, and transparent.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerParent}
          className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {cards.map((c) => (
            <motion.div key={c.title} variants={fadeUp} className="group relative h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-soft transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-lift">
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {/* Premium overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent" />
                  
                  {/* Floating Icon bridging image & text */}
                  <div className="absolute -bottom-5 left-6 flex h-11 w-11 items-center justify-center rounded-[14px] bg-white text-navy shadow-md ring-4 ring-white group-hover:bg-navy group-hover:text-white transition duration-300">
                    <c.icon size={20} />
                  </div>
                </div>

                {/* Content Section */}
                <div className="flex flex-1 flex-col p-6 pt-8">
                  <h3 className="text-[20px] font-[700] tracking-[-0.012em] text-ink group-hover:text-blue transition-colors duration-300">
                    {c.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-slate-600 flex-1">
                    {c.desc}
                  </p>
                  
                  {/* Divider and Stats */}
                  <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between">
                    <span className="text-[12.8px] font-semibold text-slate-500">
                      {c.statLabel}
                    </span>
                    <span className="text-[26px] font-[800] tracking-[-0.015em] text-navy">
                      <Counter value={c.stat} decimals={c.decimals} suffix={c.suffix} />
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-6 text-[13.8px] text-slate-600 border-t border-slate-200/90 pt-8">
          <div className="flex items-center gap-2"><span className="h-[8px] w-[8px] rounded-full bg-amber" /> Biometric verified</div>
          <div className="flex items-center gap-2"><span className="h-[8px] w-[8px] rounded-full bg-amber" /> Printed receipts</div>
          <div className="flex items-center gap-2"><span className="h-[8px] w-[8px] rounded-full bg-amber" /> Assisted filing</div>
          <div className="flex items-center gap-2"><span className="h-[8px] w-[8px] rounded-full bg-amber" /> Transparent charges</div>
        </div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  const services = [
    {
      icon: ArrowDownToLine,
      name: "Cash Deposit Assistance",
      desc: "AEPS-enabled assisted cash deposit with instant SMS confirmation and printed receipt.",
      tag: "AEPS",
    },
    {
      icon: Banknote,
      name: "Cash Withdrawal Assistance",
      desc: "Secure biometric cash withdrawal for all major banks. Fast, verified, receipt-guaranteed.",
      tag: "Fast",
    },
    {
      icon: UserPlus,
      name: "Account Opening Support",
      desc: "SBI & other bank account opening guidance, KYC document check, and form preparation.",
      tag: "SBI Desk",
    },
    {
      icon: Send,
      name: "Money Transfer Services",
      desc: "Domestic Money Transfer (DMT), UPI assistance, and beneficiary registration help.",
      tag: "DMT",
    },
    {
      icon: Landmark,
      name: "SBI Related Services",
      desc: "KYC updates, passbook coordination, pension life certificate assistance, and form fill help.",
      tag: "SBI",
    },
    {
      icon: Fingerprint,
      name: "Aadhaar & PAN Support",
      desc: "Aadhaar update guidance, e-Aadhaar print, PAN application / correction assistance.",
      tag: "Gov ID",
    },
    {
      icon: FileCheck,
      name: "Online Registrations",
      desc: "Government schemes, scholarship portals, employment exchanges, and service registrations.",
      tag: "CSC",
    },
    {
      icon: ReceiptText,
      name: "Utility Bill Payments",
      desc: "Electricity, water, gas, DTH, mobile and broadband recharges with instant confirmation.",
      tag: "BBPS",
    },
  ];

  return (
    <section id="services" className="bg-mist relative border-t border-slate-200/80">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 py-[88px] md:py-[114px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          variants={staggerParent}
          className="max-w-3xl"
        >
          <motion.div variants={fadeUp} className="text-[12.6px] font-[720] tracking-wider text-blue uppercase">What we handle for you</motion.div>
          <motion.h2 variants={fadeUp} className="display text-[34px] sm:text-[44px] md:text-[50px] leading-[1.06] mt-2">Premium Service Grid</motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[16.8px] text-slate-600 leading-relaxed">
            Clear pricing, assisted filing, and verified processing — all in one trusted center.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-90px" }}
          variants={staggerParent}
          className="mt-11 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-[18px] lg:gap-5"
        >
          {services.map((s) => (
            <motion.article
              key={s.name}
              variants={fadeUp}
              whileHover={{ y: -5 }}
              className="group relative rounded-[22px] border border-slate-200 bg-white p-[22px] shadow-soft transition-shadow hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-[48px] w-[48px] items-center justify-center rounded-[14px] bg-[#f1f5fb] text-navy ring-1 ring-[#e2e9f4] group-hover:scale-[1.035] transition">
                  <s.icon size={22} />
                </div>
                <span className="text-[11.5px] font-[700] tracking-wide text-[#b16a00] bg-[#fff3e1] border border-[#ffe0b2] rounded-full px-2.5 py-1">
                  {s.tag}
                </span>
              </div>
              <div className="mt-4 text-[17.9px] font-[700] tracking-[-0.011em] text-ink">{s.name}</div>
              <p className="mt-[10px] text-[14.65px] leading-relaxed text-slate-600 min-h-[74px]">{s.desc}</p>
              <div className="mt-5 text-[13.7px] font-[620] text-blue flex items-center gap-1.5">
                Get assistance <ArrowRight size={15} />
              </div>
              <div className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 group-hover:opacity-100 transition duration-300 ring-1 ring-[#1565c030]" />
            </motion.article>
          ))}
        </motion.div>

        <div id="sbi" className="mt-11 rounded-[24px] border border-slate-200 bg-white px-5 md:px-7 py-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 shadow-soft">
          <div className="text-[15.3px] text-slate-700">
            <strong className="text-ink font-[700]">SBI Facilitation Desk:</strong> Account opening checklists, KYC help, pension life certificates, and form assistance — 6 days a week.
          </div>
          <a href="#contact" className="inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-navy text-white px-4 py-2.5 text-[13.9px] font-[640] hover:bg-navy-700 transition">
            SBI Help <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}

function WhyChoose() {
  const pillars = [
    {
      icon: ShieldCheck,
      title: "Secure Transactions",
      desc: "Biometric-verified AEPS, encrypted processing, printed receipts, and full audit trails for every transaction.",
    },
    {
      icon: LayoutGrid,
      title: "Multiple Services Under One Roof",
      desc: "Banking BC, SBI assistance, CSC government services, documentation, and bill payments — a single counter.",
    },
    {
      icon: Clock3,
      title: "Fast Processing",
      desc: "Trained operators, optimized workflows, and live portal access. Most services completed in under 15 minutes.",
    },
    {
      icon: Headphones,
      title: "Trusted Customer Support",
      desc: "Friendly Hindi & English assistance, transparent fees displayed upfront, and SMS confirmation for every service.",
    },
  ];
  return (
    <section id="csc" className="relative bg-[#081d4c] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-[0.10]" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,.5) 1px, transparent 1px)", backgroundSize:"22px 22px"}}/>
      <div className="absolute -top-40 right-[-90px] h-[460px] w-[460px] rounded-full blur-[120px] bg-[#1565C0]/25" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10 py-[92px] md:py-[120px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-120px" }}
          variants={staggerParent}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="text-[12.7px] font-[720] tracking-wider text-[#ffcf7a] uppercase">Why citizens trust CSC ID</motion.div>
          <motion.h2 variants={fadeUp} className="display text-[34px] sm:text-[44px] md:text-[53px] leading-[1.05] mt-2">Built for trust, speed,<br/> and accessibility.</motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-[17.4px] leading-relaxed text-[#bdcbe7]">A premium, private service center experience for public banking and citizen services — no chaos, no confusion.</motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerParent}
          className="mt-12 grid md:grid-cols-2 gap-5 lg:gap-6"
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="group rounded-[24px] border border-white/[0.11] bg-white/[0.048] p-7 md:p-8 backdrop-blur transition"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-white/[0.09] text-amber ring-1 ring-white/10">
                <p.icon size={24}/>
              </div>
              <div className="mt-5 text-[21px] font-[700] tracking-[-0.011em]">{p.title}</div>
              <p className="mt-2.5 text-[15.4px] leading-relaxed text-[#c3cfe6]">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-9 grid sm:grid-cols-3 gap-6 text-[13.9px] text-[#b8c6e0] border-t border-white/10 pt-8">
          <div className="flex items-center gap-2"><BadgeCheck size={17} className="text-amber" /> MeitY / CSC registered facilitation</div>
          <div className="flex items-center gap-2"><BadgeCheck size={17} className="text-amber" /> Bank BC authorized partner</div>
          <div className="flex items-center gap-2"><BadgeCheck size={17} className="text-amber" /> Receipt for every transaction</div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", title: "Visit Service Center", text: "Walk in with your Aadhaar / PAN / bank details. No appointment needed." },
    { n: "02", title: "Submit Required Information", text: "Our staff verifies documents and prepares your application securely." },
    { n: "03", title: "Processing & Verification", text: "Biometric / portal-based secure processing with real-time status." },
    { n: "04", title: "Service Completion", text: "Instant printed receipt, SMS confirmation, and follow-up support if needed." },
  ];

  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current) return;
    const el = lineRef.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement,
            start: "top 78%",
            end: "top 38%",
            scrub: true,
          },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="process" className="bg-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 py-[92px] md:py-[116px]">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-110px" }}
          variants={staggerParent}
          className="max-w-2xl"
        >
          <motion.div variants={fadeUp} className="text-[12.7px] font-[720] tracking-wider text-blue uppercase">Simple service process</motion.div>
          <motion.h2 variants={fadeUp} className="display text-[34px] sm:text-[44px] md:text-[50px] leading-[1.06] mt-2">
            Walk in. We assist. Done.
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-3 text-[16.8px] text-slate-600">Four clear steps, transparent fees, assisted end-to-end.</motion.p>
        </motion.div>

        {/* Desktop horizontal */}
        <div className="mt-14 hidden md:block">
          <div className="relative">
            <div className="absolute left-[44px] right-[44px] top-[34px] h-[2px] bg-slate-200" />
            <div ref={lineRef} className="absolute left-[44px] right-[44px] top-[34px] h-[2px] bg-gradient-to-r from-navy via-blue to-amber" />
            <div className="grid grid-cols-4 gap-7">
              {steps.map((s) => (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                >
                  <div className="relative flex h-[68px] w-[68px] items-center justify-center rounded-full bg-white ring-8 ring-white shadow-soft border-[2px] border-[#d9e3f1]">
                    <span className="display text-[19px] text-navy">{s.n}</span>
                  </div>
                  <div className="mt-5 text-[18.4px] font-[720] text-ink">{s.title}</div>
                  <p className="mt-2 text-[14.8px] leading-relaxed text-slate-600">{s.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical */}
        <div className="md:hidden mt-10 relative pl-10">
          <div className="absolute left-[20px] top-2 bottom-2 w-[2px] bg-slate-200" />
          <div className="space-y-9">
            {steps.map((s) => (
              <div key={s.n} className="relative">
                <div className="absolute -left-10 top-0 flex h-[44px] w-[44px] items-center justify-center rounded-full bg-white border border-slate-300 shadow-soft">
                  <span className="text-[13.8px] font-[700] text-navy">{s.n}</span>
                </div>
                <div className="text-[17.5px] font-[700] text-ink">{s.title}</div>
                <p className="mt-1.5 text-[14.6px] leading-relaxed text-slate-600">{s.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-[18px] bg-mist border border-slate-200 px-5 py-4 text-[14.2px] text-slate-700">
          Bring: Aadhaar + registered mobile for AEPS. For PAN / registrations — Aadhaar, photo & supporting documents. We’ll check everything before submission.
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[#0a1e49]" />
        <img
          src="/images/cta_light_bg.png"
          alt="Abstract pattern background"
          className="absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-overlay"
        />
        <div className="absolute inset-0 opacity-[.22]" style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,.11) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
          backgroundSize: "62px 62px"
        }}/>
        <div className="absolute -top-28 -right-28 h-[440px] w-[440px] rounded-full bg-[#1565C0]/28 blur-[120px]" />
        <div className="absolute -bottom-28 -left-24 h-[400px] w-[400px] rounded-full bg-[#ff9800]/14 blur-[110px]" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 lg:px-10 py-[92px] md:py-[116px]">
        <div className="grid lg:grid-cols-[1.18fr_0.82fr] gap-10 items-center">
          <div>
            <div className="text-[12.7px] font-[720] tracking-wider text-[#ffcc7d] uppercase">We’re here to help</div>
            <h3 className="display mt-3 text-white text-[36px] sm:text-[48px] md:text-[56px] leading-[1.04]">
              Need Banking or Government<br />Service Assistance?
            </h3>
            <p className="mt-4 text-[17.6px] leading-relaxed text-[#c4cfe6] max-w-[620px]">
              Our team is ready to help with financial services, documentation, registrations, and citizen support — fast, secure, and assisted.
            </p>

            <div className="mt-7 flex flex-wrap gap-3.5">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-amber px-[22px] py-[13px] text-[15.3px] font-[740] text-[#221401] shadow-ember transition hover:bg-amber-600 hover:brightness-[1.02]">
                Get Assistance <ArrowRight size={18} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.045] px-[22px] py-[13px] text-[15.2px] font-[650] text-white backdrop-blur hover:bg-white/[0.085] transition">
                Contact Us
              </a>
            </div>

            <div className="mt-6 text-[13.6px] text-[#b6c4de] flex flex-wrap gap-x-7 gap-y-2">
              <span>Avg. wait: &lt; 5 min</span>
              <span>Walk-in only</span>
              <span>SMS confirmation</span>
            </div>
          </div>

          <div className="lg:justify-self-end w-full max-w-[460px]">
            <div className="rounded-[26px] border border-white/12 bg-white/[0.057] backdrop-blur-xl p-6 md:p-7 shadow-[0_20px_80px_rgba(0,0,0,.34)]">
              <div className="text-[13.4px] text-[#c8d4ea]">Today at CSC ID</div>
              <div className="mt-5 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="display text-[30px] text-white">96</div>
                  <div className="text-[11.8px] text-[#b3c3df]">Services done</div>
                </div>
                <div>
                  <div className="display text-[30px] text-white">9.4</div>
                  <div className="text-[11.8px] text-[#b3c3df]">CSAT / 10</div>
                </div>
                <div>
                  <div className="display text-[30px] text-white">0</div>
                  <div className="text-[11.8px] text-[#b3c3df]">Failed txn</div>
                </div>
              </div>
              <div className="mt-5 rounded-xl bg-white/[0.052] border border-white/10 px-4 py-3 text-[13.8px] text-[#d2dcea] flex items-center gap-2">
                <IndianRupee size={15} className="text-amber" /> Transparent service fees displayed at counter
              </div>
              <div className="mt-3 text-[12.6px] text-[#a9b9d6]">Mon–Sat • 9:00 AM – 7:00 PM • Janakpuri, New Delhi</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="bg-[#f7f8fb] border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-5 md:px-8 lg:px-10 py-[70px] md:py-[84px]">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-navy text-white">
                <Landmark size={22} />
              </div>
              <div>
                <div className="text-[20px] font-[760] tracking-[-0.012em]">CSC ID</div>
                <div className="text-[12.7px] text-slate-600 -mt-[2px]">Digital Banking & Citizen Services</div>
              </div>
            </div>
            <p className="mt-4 max-w-[440px] text-[14.9px] leading-relaxed text-slate-600">
              A MeitY-registered citizen service facilitation center providing assisted banking (Bank BC), SBI support, CSC government services, documentation, and registrations — with transparent fees and printed receipts.
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-[11.8px]">
              <span className="rounded-full bg-white border border-slate-200 px-3 py-1.5 text-slate-700">Bank BC Partner</span>
              <span className="rounded-full bg-white border border-slate-200 px-3 py-1.5 text-slate-700">CSC Registered</span>
              <span className="rounded-full bg-white border border-slate-200 px-3 py-1.5 text-slate-700">SBI Facilitation</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[13.4px] font-[720] text-slate-800 mb-3">Services</div>
            <ul className="space-y-[10px] text-[14.3px] text-slate-600">
              <li><a className="hover:text-ink" href="#services">AEPS Banking</a></li>
              <li><a className="hover:text-ink" href="#services">Money Transfer</a></li>
              <li><a className="hover:text-ink" href="#services">SBI Assistance</a></li>
              <li><a className="hover:text-ink" href="#services">Aadhaar / PAN</a></li>
              <li><a className="hover:text-ink" href="#services">Bill Payments</a></li>
              <li><a className="hover:text-ink" href="#services">Registrations</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <div className="text-[13.4px] font-[720] text-slate-800 mb-3">Quick Links</div>
            <ul className="space-y-[10px] text-[14.3px] text-slate-600">
              <li><a className="hover:text-ink" href="#services">Service Charges</a></li>
              <li><a className="hover:text-ink" href="#process">How it works</a></li>
              <li><a className="hover:text-ink" href="#csc">Why CSC ID</a></li>
              <li><a className="hover:text-ink" href="#contact">Visit Center</a></li>
              <li><a className="hover:text-ink" href="#">Grievance</a></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <div className="text-[13.4px] font-[720] text-slate-800 mb-3">Visit / Contact</div>
            <ul className="space-y-3 text-[14.4px] text-slate-700">
              <li className="flex gap-2.5"><MapPin size={17} className="text-navy mt-0.5 shrink-0" /><span>B-24, Community Center, Janakpuri District Centre, New Delhi – 110058</span></li>
              <li className="flex items-center gap-2.5"><Phone size={16} className="text-navy" /><a href="tel:+919650012345">+91 96500 12345</a></li>
              <li className="flex items-center gap-2.5"><Mail size={16} className="text-navy" /><a href="mailto:help@cscid.in">help@cscid.in</a></li>
            </ul>
            <div className="mt-4 text-[13.65px] text-slate-600">Mon – Sat • 9:00 AM – 7:00 PM<br/>Sunday closed</div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-[13.2px] text-slate-600">
          <div>© {new Date().getFullYear()} CSC ID Digital Services. All rights reserved.</div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-ink">Privacy</a>
            <a href="#" className="hover:text-ink">Terms</a>
            <a href="#" className="hover:text-ink">Receipt Policy</a>
          </div>
        </div>

        <div className="mt-6 rounded-2xl bg-white border border-slate-200 px-4 md:px-5 py-4 text-[12.8px] leading-relaxed text-slate-600">
          <strong className="text-slate-800">Compliance note:</strong> CSC ID is an authorized Service Facilitation / Bank BC Center. We assist citizens with AEPS banking transactions and government portal submissions. We are not a bank branch. Bank services are processed via authorized BC / AEPS networks. Fees are displayed at the counter before processing. Always collect your printed receipt.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useLenis();

  // Subtle GSAP intro reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 86%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 22, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.62, stagger: 0.08, ease: "power3.out", overwrite: true }
          ),
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink antialiased">
      <TopNav />
      <main>
        <Hero />
        <OverviewCards />
        <ServicesGrid />
        <WhyChoose />
        <Process />
        <CTA />
      </main>
      <Footer />

      {/* Floating helper */}
      <a
        href="#contact"
        className="fixed bottom-5 right-5 z-[60] rounded-full bg-navy text-white px-4 py-3 text-[13.6px] font-[680] shadow-lift flex items-center gap-2 hover:bg-navy-700 transition"
      >
        <ClipboardCheck size={16} />
        Get Assistance
      </a>
    </div>
  );
}