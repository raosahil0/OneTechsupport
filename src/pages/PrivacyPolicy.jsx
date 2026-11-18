import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Shield, Lock, Eye, FileText, Database, UserCheck,
  Server, AlertCircle, Mail, Phone, MapPin, CheckCircle2,
  ArrowRight, RefreshCw, KeyRound, Globe
} from "lucide-react";
import SEO from "../components/SEO";
import { pageSeo } from "../seo/pageSeo";

export default function PrivacyPolicy() {
  const lastUpdated = "November 17, 2026";

  const keyPoints = [
    {
      icon: Lock,
      title: "Data Confidentiality",
      description: "We never sell, rent, or trade your personal or corporate data to third parties for marketing purposes."
    },
    {
      icon: Server,
      title: "Encrypted Storage",
      description: "Support ticket submissions, credentials, and telemetry are transmitted and stored with modern TLS/SSL encryption."
    },
    {
      icon: UserCheck,
      title: "Controlled Access",
      description: "Only certified engineers assigned to your specific ticket or AMC contract have vetted access to technical diagnostics."
    },
    {
      icon: KeyRound,
      title: "Remote Session Privacy",
      description: "All remote support sessions require your explicit real-time approval and can be terminated by you at any moment."
    }
  ];

  const sections = [
    {
      id: "collection",
      title: "1. Information We Collect",
      icon: Database,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            When you interact with S'K ONE Tech Support (&ldquo;SKONE&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) through our website (<span className="text-brand-blue font-semibold">skonetechsupport.com</span>), client portal, support ticketing forms, or direct communications, we may collect the following categories of information:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-slate-800">Direct Contact Information:</strong> Name, professional email address, telephone number, company/organization name, and geographic location when submitted via contact or service inquiry forms.
            </li>
            <li>
              <strong className="text-slate-800">Support & Ticket Telemetry:</strong> Hardware model details, operating system versions, error logs, network topologies, and issue descriptions provided during ticket creation or troubleshooting.
            </li>
            <li>
              <strong className="text-slate-800">Remote Diagnostic Data:</strong> With your direct permission, temporary diagnostic logs, active process lists, and hardware performance metrics generated during live remote screen-share or troubleshooting sessions.
            </li>
            <li>
              <strong className="text-slate-800">Automated Usage & Security Logs:</strong> IP address, browser type, device information, access timestamps, and anti-abuse telemetry (e.g. rate-limiting checks and honeypot validation to thwart automated spam).
            </li>
          </ul>
        </div>
      )
    },
    {
      id: "usage",
      title: "2. How We Use Your Information",
      icon: Eye,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>We use collected data solely for legitimate business, operational, and technical support purposes, including:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Delivering, diagnosing, and fulfilling on-demand IT helpdesk requests, remote assistance, and Annual Maintenance Contracts (AMC).</li>
            <li>Communicating ticket progress, dispatching on-site engineers, and delivering post-resolution reports.</li>
            <li>Generating commercial quotations, invoicing, and contract renewals for enterprise services.</li>
            <li>Safeguarding our web infrastructure, preventing DDoS attacks, bot submissions, and unauthorized portal logins.</li>
            <li>Improving system performance, service workflows, and technical response times across our regional service hubs.</li>
          </ul>
        </div>
      )
    },
    {
      id: "remote-support",
      title: "3. Remote Diagnostic & Support Protocols",
      icon: Shield,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            Remote desktop sessions are an integral component of our quick-response IT support services. We adhere strictly to the following remote protocols:
          </p>
          <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-4 space-y-2">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-brand-blue" /> Explicit Client Permission Required
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              No remote connection is ever initiated without your knowledge and explicit confirmation. You maintain visual oversight of the screen at all times during the session and may terminate the connection immediately at your discretion.
            </p>
          </div>
          <p>
            Our technicians are strictly prohibited from copying, browsing, or extracting personal photos, personal emails, confidential client credentials, or private documents unrelated to the technical ticket scope.
          </p>
        </div>
      )
    },
    {
      id: "sharing",
      title: "4. Information Sharing & Third Parties",
      icon: Globe,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            We do not sell, license, lease, or monetize your personal information. Data is only shared under strictly constrained operational circumstances:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-slate-800">Vetted Infrastructure Providers:</strong> Highly reliable cloud partners who host our secure databases (Supabase), website infrastructure (Vercel), and transactional email notifications (EmailJS), all operating under stringent confidentiality agreements.
            </li>
            <li>
              <strong className="text-slate-800">Legal Requirements:</strong> When mandated by applicable laws, court orders, or authorized governmental regulatory authorities within the jurisdiction of India.
            </li>
            <li>
              <strong className="text-slate-800">Protection of Rights:</strong> When essential to investigate potential security breaches, enforce agreements, or protect the safety and property of SKONE and our clients.
            </li>
          </ul>
        </div>
      )
    },
    {
      id: "security",
      title: "5. Data Security & Storage",
      icon: Lock,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            We deploy multi-layered technical, physical, and administrative safeguards designed to shield your data against unauthorized access, loss, or alteration.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>End-to-end transport layer security (HTTPS/TLS) across all client touchpoints.</li>
            <li>Role-Based Access Control (RBAC) ensuring technicians access only tickets assigned directly to them.</li>
            <li>Proactive client-side and server-side rate-limiting to mitigate brute-force attempts and automated scraping.</li>
            <li>Periodic security audits and sanitization of legacy diagnostic files.</li>
          </ul>
        </div>
      )
    },
    {
      id: "rights",
      title: "6. Your Rights & Data Choices",
      icon: UserCheck,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>Depending on your jurisdiction and applicable data protection regulations, you possess the right to:</p>
          <ul className="list-disc pl-5 space-y-2">
            <li>Request a copy of the personal contact details and ticket records we hold about your organization.</li>
            <li>Request correction or rectification of incomplete or outdated information.</li>
            <li>Request deletion or erasure of your contact details, subject to statutory retention requirements for financial auditing and tax compliance.</li>
            <li>Unsubscribe from non-essential newsletters or updates using the link provided in the email or by contacting us directly.</li>
          </ul>
        </div>
      )
    },
    {
      id: "cookies",
      title: "7. Cookies & Local Browser Storage",
      icon: FileText,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            Our website utilizes minimal, necessary browser storage (such as session tokens and transient anti-abuse cookies) required to deliver reliable navigation, authenticate portal sessions, and prevent form spamming. We do not use intrusive third-party cross-site advertising trackers.
          </p>
        </div>
      )
    },
    {
      id: "updates",
      title: "8. Policy Revisions",
      icon: RefreshCw,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            We may periodically revise this Privacy Policy to reflect advancements in our technology stack, evolving regulatory frameworks, or expanded service offerings. The &ldquo;Last Updated&rdquo; date at the top of this document will always reflect the active effective release.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-28 font-sans">
      <SEO {...pageSeo.privacyPolicy} />

      {/* Hero Header Section */}
      <section className="pt-32 pb-20 px-6 text-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(37,99,235,0.18),transparent_65%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black bg-white text-brand-blue border border-white shadow-lg shadow-white/10 uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5 text-brand-blue" /> Legal & Transparency
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Your trust is our cornerstone. Discover how S'K ONE Tech Support collects, secures, and handles corporate infrastructure data and client information.
          </p>
          <div className="pt-2 text-[11px] text-slate-400 font-medium">
            Effective Date & Last Updated: <span className="text-white font-semibold">{lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Key Highlights Grid */}
      <section className="px-6 max-w-5xl mx-auto -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {keyPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-150 rounded-2xl p-5 shadow-sm space-y-2.5 transition-all hover:shadow-md"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{point.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{point.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Content Sections */}
      <section className="max-w-4xl mx-auto px-6 pt-14 space-y-8">
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-10">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <div key={section.id} id={section.id} className="scroll-mt-28 space-y-4">
                <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                  <div className="p-2 bg-blue-50 text-brand-blue rounded-xl">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                    {section.title}
                  </h2>
                </div>
                <div className="pt-1">
                  {section.content}
                </div>
              </div>
            );
          })}
        </div>

        {/* Contact & Grievance Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-md space-y-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-brand-blue/20 text-brand-blue rounded-xl mt-1">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Privacy Officer & Inquiries</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                If you have questions regarding this Privacy Policy, wish to exercise your data rights, or need assistance regarding confidential infrastructure logs, reach out to our dedicated privacy contact:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-slate-300">
            <a
              href="mailto:skonetechsupport@gmail.com"
              className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors"
            >
              <Mail className="w-4 h-4 text-brand-blue shrink-0" />
              <span className="truncate">skonetechsupport@gmail.com</span>
            </a>
            <a
              href="tel:+917678627526"
              className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-blue shrink-0" />
              <span>+91 7678627526</span>
            </a>
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <MapPin className="w-4 h-4 text-brand-blue shrink-0" />
              <span className="truncate">Delhi NCR, Gurugram & Jaipur</span>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/80">
            <span className="text-[11px] text-slate-400">
              Need to review our operational service agreement?
            </span>
            <Link
              to="/terms-of-service"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-blue-400 transition-colors"
            >
              Read Terms of Service <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
