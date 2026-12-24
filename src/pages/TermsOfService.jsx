import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FileText, ShieldCheck, Clock, CreditCard, HardDrive,
  Cpu, AlertTriangle, Scale, CheckCircle2, ArrowRight,
  Mail, Phone, MapPin, Briefcase, HelpCircle
} from "lucide-react";
import SEO from "../components/SEO";
import { pageSeo } from "../seo/pageSeo";

export default function TermsOfService() {
  const lastUpdated = "November 17, 2026";

  const keyGuarantees = [
    {
      icon: Clock,
      title: "SLA Commitments",
      description: "Dedicated response windows based on priority levels, with rapid triage for critical infrastructure outages."
    },
    {
      icon: HardDrive,
      title: "Data Backup Mandate",
      description: "Clear guidelines on pre-repair data backups to protect your critical business information before maintenance."
    },
    {
      icon: CreditCard,
      title: "Transparent Billing",
      description: "Clear upfront quotes for AMC contracts, hardware repairs, and milestone-based software projects."
    },
    {
      icon: ShieldCheck,
      title: "Code & Asset Ownership",
      description: "Clients retain 100% intellectual property ownership of bespoke software deliverables upon full invoice settlement."
    }
  ];

  const sections = [
    {
      id: "acceptance",
      title: "1. Acceptance of Terms",
      icon: FileText,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;, &ldquo;Agreement&rdquo;) constitute a legally binding agreement between you (whether individually or on behalf of an enterprise entity, referred to as &ldquo;Client&rdquo;, &ldquo;you&rdquo;, or &ldquo;your&rdquo;) and <strong>S'K ONE Tech Support</strong> (&ldquo;SKONE&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;), governing your access to and use of our website (<span className="text-brand-blue font-semibold">skonetechsupport.com</span>), client portal, on-demand IT helpdesk, remote support sessions, Annual Maintenance Contracts (AMC), and bespoke software engineering services.
          </p>
          <p>
            By booking a service ticket, executing an AMC quotation, engaging our remote technicians, or accessing our client portal, you acknowledge that you have read, understood, and agreed to be bound by these Terms. If you do not agree to these Terms, you must immediately refrain from utilizing our services.
          </p>
        </div>
      )
    },
    {
      id: "services",
      title: "2. Description & Scope of Services",
      icon: Cpu,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            S'K ONE Tech Support delivers professional IT solutions across India (including core hubs in Gurugram, Delhi, Noida, Jaipur, Bhiwadi, Dharuhera, Rewari, Chandigarh, Neemrana, and Behror). Our services encompass:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-slate-800">24/7 IT & Remote Tech Support:</strong> Remote desktop diagnostics, software installations, driver fixes, peripheral troubleshooting, and system optimization.</li>
            <li><strong className="text-slate-800">Managed IT Services:</strong> Proactive workstation monitoring, server maintenance, patch management, and automated system health reporting.</li>
            <li><strong className="text-slate-800">Hardware & Computer Repair:</strong> Commercial desktop, workstation, and laptop maintenance, screen/keyboard replacements, motherboard diagnostics, and SSD/RAM upgrades.</li>
            <li><strong className="text-slate-800">Network & Infrastructure Support:</strong> Cisco router setup, managed switches, firewall rules, VLAN segmentation, bandwidth QoS, and secure corporate Wi-Fi architectures.</li>
            <li><strong className="text-slate-800">Annual Maintenance Contracts (AMC):</strong> Comprehensive and non-comprehensive enterprise contracts covering scheduled preventive visits, unlimited breakdown calls, and priority helpdesk tickets.</li>
            <li><strong className="text-slate-800">Software & Web Application Engineering:</strong> Full-stack web and mobile application engineering (React, Next.js, Node.js, Flutter), database pipelines, and cloud deployments.</li>
          </ul>
        </div>
      )
    },
    {
      id: "remote-access",
      title: "3. Remote Diagnostic & Support Protocols",
      icon: ShieldCheck,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            When you request remote support, you grant authorized SKONE technicians permission to remotely view and control your specified workstation or server solely for diagnostic and repair purposes.
          </p>
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 space-y-2">
            <h4 className="font-bold text-amber-900 text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600" /> Client Presence Requirement
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              We strongly advise an authorized representative of the Client remain present and observe the screen during the entire remote desktop diagnostic session. You retain the right to terminate the remote connection at any time by closing the session window.
            </p>
          </div>
          <p>
            You agree to close all confidential, banking, proprietary, or personal windows and documents prior to permitting remote access to your device.
          </p>
        </div>
      )
    },
    {
      id: "backups",
      title: "4. Client Responsibilities & Data Backup Obligation",
      icon: HardDrive,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            <strong>Crucial Notice Regarding Data Backups:</strong> The Client is solely responsible for creating and maintaining comprehensive, verified backups of all critical data, databases, and operating systems prior to requesting any hardware repairs, operating system reinstallations, disk formatting, or system migrations.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              While our technicians exercise supreme professional diligence to safeguard client data, SKONE cannot be held liable for loss or corruption of unbacked data resulting from pre-existing disk degradation, bad sectors, virus damage, or unexpected hardware failures during servicing.
            </li>
            <li>
              The Client must provide accurate system descriptions, admin credentials (where necessary for configuration), and safe physical access during on-site engineer visits.
            </li>
            <li>
              The Client is responsible for safeguarding any portal login credentials, passwords, or API keys provided for tracking tickets or managing subscriptions.
            </li>
          </ul>
        </div>
      )
    },
    {
      id: "sla",
      title: "5. Service Level Agreements (SLAs) & Response Times",
      icon: Clock,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            Service response times are governed by your selected support tier or AMC terms:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong className="text-slate-800">Priority 1 (Critical Outage):</strong> Complete network/server breakdown preventing normal operations — initial triage within 30 to 60 minutes for active AMC clients.</li>
            <li><strong className="text-slate-800">Priority 2 (High / Degraded System):</strong> Significant business disruption without total stoppage — response within 2 to 4 business hours.</li>
            <li><strong className="text-slate-800">Priority 3 (Standard Request / Routine Inquiry):</strong> Standard workstations, driver updates, new software installations — response within 24 business hours.</li>
          </ul>
          <p className="text-xs text-slate-500">
            * Response times represent the initiation of diagnosis or technician assignment. Actual resolution times may vary depending on spare-part availability, ISP dependencies, or hardware diagnostics complexity.
          </p>
        </div>
      )
    },
    {
      id: "payments",
      title: "6. Quotations, Billing & Payment Terms",
      icon: CreditCard,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-slate-800">Quotations & Estimates:</strong> All quotes provided for hardware replacements, on-site services, or custom development remain valid for 15 calendar days from the date of issuance unless explicitly stated otherwise.
            </li>
            <li>
              <strong className="text-slate-800">AMC Contracts:</strong> AMC fees are billed according to the agreed schedule (annually, quarterly, or monthly). Renewal invoices must be settled prior to the expiration date to maintain seamless on-demand support and SLA priority.
            </li>
            <li>
              <strong className="text-slate-800">Development Projects:</strong> Software development is conducted on defined milestone billing (e.g., initial deposit, phase approvals, final deployment). Deliverables are handed over upon final payment receipt.
            </li>
            <li>
              <strong className="text-slate-800">Late Payments:</strong> Accounts overdue beyond 30 days may be subject to a suspension of non-emergency support services until outstanding balances are cleared.
            </li>
          </ul>
        </div>
      )
    },
    {
      id: "ip",
      title: "7. Intellectual Property Rights",
      icon: Briefcase,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            <strong className="text-slate-800">Custom Software Deliverables:</strong> Upon full and final settlement of all contract invoices, the Client owns the custom source code, design assets, and documentation authored specifically for that bespoke development engagement.
          </p>
          <p>
            <strong className="text-slate-800">SKONE Proprietary Assets:</strong> All trademarks, brand logos, service names, internal automation scripts, proprietary diagnostic toolkits, and website source materials remain the exclusive intellectual property of S'K ONE Tech Support.
          </p>
        </div>
      )
    },
    {
      id: "liability",
      title: "8. Limitation of Liability & Disclaimers",
      icon: AlertTriangle,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            To the maximum extent permitted by applicable Indian law:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              SKONE delivers technical consulting, repairs, and support services on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. While we strive for 100% operational excellence, we do not warrant that third-party software, operating systems, cloud providers, or ISP connections will operate entirely error-free or uninterrupted.
            </li>
            <li>
              In no event shall SKONE, its founders, or its technicians be liable for incidental, consequential, special, or punitive damages, including loss of business profits, data corruption, or downtime resulting from pre-existing hardware flaws or third-party vendor failures.
            </li>
            <li>
              Our total aggregate liability under any claim arising out of or related to our services shall not exceed the total fees paid by the Client to SKONE for the specific service ticket or AMC contract period under dispute.
            </li>
          </ul>
        </div>
      )
    },
    {
      id: "termination",
      title: "9. Term, Suspension & Termination",
      icon: Scale,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            Either party may terminate an ongoing maintenance agreement or project contract by providing 30 days&rsquo; written notice to the other party. In the event of material breach of these Terms, non-payment, or abusive conduct towards support staff, SKONE reserves the right to suspend or terminate services immediately.
          </p>
          <p>
            Upon termination, the Client remains liable for all completed work, disbursed hardware parts, and pro-rata AMC services rendered up to the effective termination date.
          </p>
        </div>
      )
    },
    {
      id: "governing-law",
      title: "10. Governing Law & Dispute Resolution",
      icon: Scale,
      content: (
        <div className="space-y-4 text-slate-600 text-sm leading-relaxed">
          <p>
            This Agreement and any dispute or claim arising out of or in connection with it shall be governed by and construed in accordance with the laws of <strong>India</strong>.
          </p>
          <p>
            Any legal dispute, suit, or proceeding arising under or related to these Terms shall be subject to the exclusive jurisdiction of the competent courts located in <strong>Gurugram / Delhi / Jaipur</strong>, India. Both parties agree to initially pursue good-faith amicable negotiation for a minimum period of 30 days before initiating formal litigation.
          </p>
        </div>
      )
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen pb-28 font-sans">
      <SEO {...pageSeo.termsOfService} />

      {/* Hero Header Section */}
      <section className="pt-32 pb-20 px-6 text-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(37,99,235,0.18),transparent_65%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-black bg-white text-brand-blue border border-white shadow-lg shadow-white/10 uppercase tracking-widest">
            <FileText className="w-3.5 h-3.5 text-brand-blue" /> Terms of Engagement
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Clear standards, transparent commitments, and dependable SLAs. Review the conditions governing our IT operations, helpdesk support, and custom software delivery.
          </p>
          <div className="pt-2 text-[11px] text-slate-400 font-medium">
            Effective Date & Last Updated: <span className="text-white font-semibold">{lastUpdated}</span>
          </div>
        </div>
      </section>

      {/* Key Guarantees Grid */}
      <section className="px-6 max-w-5xl mx-auto -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {keyGuarantees.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-2.5 transition-all hover:shadow-md"
              >
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-brand-blue flex items-center justify-center">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{item.description}</p>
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

        {/* Contact & Legal Inquiries Card */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-md space-y-6">
          <div className="flex items-start gap-3">
            <div className="p-2.5 bg-brand-blue/20 text-brand-blue rounded-xl mt-1">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Legal & Contract Support</h3>
              <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                Have custom master service agreement (MSA) requirements, custom enterprise SLA needs, or questions regarding our service conditions?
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
              Interested in how we protect your personal and infrastructure data?
            </span>
            <Link
              to="/privacy-policy"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue hover:text-blue-400 transition-colors"
            >
              Read Privacy Policy <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
