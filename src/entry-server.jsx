import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AppLayout } from "./App.jsx";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ITSupport from "./pages/ITSupport";
import ManagedITServices from "./pages/ManagedITServices";
import NetworkSupport from "./pages/NetworkSupport";
import ServerSupport from "./pages/ServerSupport";
import PrinterSupport from "./pages/PrinterSupport";
import ComputerRepair from "./pages/ComputerRepair";
import CyberSecurity from "./pages/CyberSecurity";
import AMC from "./pages/AMC";
import WebAppDevelopment from "./pages/WebAppDevelopment";
import SoftwareDevelopment from "./pages/SoftwareDevelopment";
import TechSupport from "./pages/TechSupport";
import Projects from "./pages/Projects";
import Clients from "./pages/Clients";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import NotFound from "./pages/NotFound";

export function render(url) {
  const helmetContext = {};

  const html = renderToString(
    <React.StrictMode>
      <HelmetProvider context={helmetContext}>
        <StaticRouter location={url}>
          <AppLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/app-and-web-development" element={<WebAppDevelopment />} />
              <Route path="/software-development" element={<SoftwareDevelopment />} />
              <Route path="/tech-support" element={<TechSupport />} />
              <Route path="/it-support" element={<ITSupport />} />
              <Route path="/managed-it-services" element={<ManagedITServices />} />
              <Route path="/network-support" element={<NetworkSupport />} />
              <Route path="/server-support" element={<ServerSupport />} />
              <Route path="/printer-support" element={<PrinterSupport />} />
              <Route path="/computer-repair" element={<ComputerRepair />} />
              <Route path="/cyber-security" element={<CyberSecurity />} />
              <Route path="/annual-maintenance-contract" element={<AMC />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:slug" element={<BlogPost />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/404" element={<NotFound />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AppLayout>
        </StaticRouter>
      </HelmetProvider>
    </React.StrictMode>
  );

  const { helmet } = helmetContext;
  const head = [
    helmet?.title?.toString() || "",
    helmet?.meta?.toString() || "",
    helmet?.link?.toString() || "",
    helmet?.script?.toString() || "",
  ]
    .filter(Boolean)
    .join("\n  ");

  return { html, head };
}
