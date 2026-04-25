import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ArabicNameGenerator from "./pages/ArabicNameGenerator";
import ArabicTattooGenerator from "./pages/ArabicTattooGenerator";
import ArabicCalligraphyFonts from "./pages/ArabicCalligraphyFonts";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Terms from "./pages/Terms";
import Contact from "./pages/Contact";

const SEO_CONFIG = {
  "/": {
    title: "Arabic Calligraphy Generator | Names, Tattoos, and PNG Download",
    description:
      "Generate Arabic calligraphy online for names, tattoos, logos, and social posts. Convert English or Arabic text and download high-quality PNG.",
  },
  "/arabic-name-generator": {
    title: "Arabic Name Generator | Stylish Arabic Name Designs",
    description:
      "Write your name in Arabic calligraphy with multiple styles, colors, and layout options. Create and download beautiful Arabic name designs.",
  },
  "/arabic-tattoo-generator": {
    title: "Arabic Tattoo Generator | Arabic Tattoo Name Styles",
    description:
      "Preview Arabic tattoo name ideas in elegant calligraphy styles. Customize design and export PNG for reference.",
  },
  "/arabic-calligraphy-fonts": {
    title: "Arabic Calligraphy Fonts | Popular Script Styles",
    description:
      "Explore popular Arabic calligraphy fonts and script styles like Naskh, Thuluth, Diwani, and Kufic for creative design work.",
  },
  "/about": {
    title: "About | Arabic Calligraphy Generator",
    description:
      "Learn about the Arabic Calligraphy Generator project, features, and how the tool helps create Arabic-style text designs online.",
  },
  "/contact": {
    title: "Contact | Arabic Calligraphy Generator",
    description: "Contact the Arabic Calligraphy Generator team for support, feedback, and collaboration inquiries.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Arabic Calligraphy Generator",
    description: "Read the privacy policy for Arabic Calligraphy Generator and understand how data is handled.",
  },
  "/terms": {
    title: "Terms and Conditions | Arabic Calligraphy Generator",
    description: "Read the terms and conditions for using Arabic Calligraphy Generator.",
  },
};

const FAQ_SCHEMA_ITEMS = [
  {
    q: "What is an Arabic calligraphy generator?",
    a: "It is an online tool that converts text into Arabic-style script and lets you customize the visual design.",
  },
  {
    q: "Can I write my name in Arabic?",
    a: "Yes. Type your name in English or Arabic and the generator will produce an Arabic output preview.",
  },
  {
    q: "Is Arabic transliteration always accurate?",
    a: "Not always. Rule-based transliteration gives a close result, but native spelling can vary by region and context.",
  },
  {
    q: "Can I download the calligraphy as PNG?",
    a: "Yes. Use the Download PNG button to export your design as an image.",
  },
  {
    q: "Can I use this for tattoos?",
    a: "Yes. The tattoo style and customization settings are built for tattoo concept previews.",
  },
  {
    q: "What are the most popular Arabic calligraphy styles?",
    a: "Popular styles include Naskh, Thuluth, Diwani, Kufic, and Ruq'ah.",
  },
  {
    q: "Is this tool free?",
    a: "Yes. This tool is free to use.",
  },
];

function setOrCreateMeta(selector, attribute, keyValue, content) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attribute, keyValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", rel);
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

function upsertJsonLd(id, payload) {
  let script = document.querySelector(`script[data-schema-id="${id}"]`);
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("data-schema-id", id);
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const siteUrl = (import.meta.env.VITE_SITE_URL || window.location.origin).replace(/\/$/, "");
    const pathname = location.pathname || "/";
    const seo = SEO_CONFIG[pathname] || SEO_CONFIG["/"];
    const canonical = `${siteUrl}${pathname}`;

    document.title = seo.title;
    setOrCreateMeta('meta[name="description"]', "name", "description", seo.description);
    setOrCreateMeta('meta[property="og:title"]', "property", "og:title", seo.title);
    setOrCreateMeta('meta[property="og:description"]', "property", "og:description", seo.description);
    setOrCreateMeta('meta[property="og:type"]', "property", "og:type", "website");
    setOrCreateMeta('meta[property="og:url"]', "property", "og:url", canonical);
    setOrCreateMeta('meta[property="og:site_name"]', "property", "og:site_name", "Arabic Calligraphy Generator");
    setOrCreateMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setOrCreateMeta('meta[name="twitter:title"]', "name", "twitter:title", seo.title);
    setOrCreateMeta('meta[name="twitter:description"]', "name", "twitter:description", seo.description);
    upsertLink("canonical", canonical);

    const websiteSchema = {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Arabic Calligraphy Generator",
      url: siteUrl,
      inLanguage: "en",
      description: SEO_CONFIG["/"].description,
      potentialAction: {
        "@type": "Action",
        name: "Generate Arabic calligraphy text",
        target: `${siteUrl}/`,
      },
    };

    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Arabic Calligraphy Generator",
      url: siteUrl,
    };

    upsertJsonLd("website", websiteSchema);
    upsertJsonLd("organization", organizationSchema);

    if (pathname === "/") {
      const appSchema = {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "Arabic Calligraphy Generator",
        applicationCategory: "DesignApplication",
        operatingSystem: "Web",
        url: canonical,
        description: seo.description,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      };

      const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_SCHEMA_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      };

      upsertJsonLd("webapp", appSchema);
      upsertJsonLd("faq", faqSchema);
    } else {
      const homeOnlySchemas = ["webapp", "faq"];
      for (const schemaId of homeOnlySchemas) {
        const script = document.querySelector(`script[data-schema-id="${schemaId}"]`);
        if (script) {
          script.remove();
        }
      }
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header />
      <main className="px-4 pb-12 pt-24 sm:px-6 lg:px-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/arabic-name-generator" element={<ArabicNameGenerator />} />
          <Route path="/arabic-tattoo-generator" element={<ArabicTattooGenerator />} />
          <Route path="/arabic-calligraphy-fonts" element={<ArabicCalligraphyFonts />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
