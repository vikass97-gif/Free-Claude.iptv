import Script from "next/script";
import { SITE_CONFIG, Plan } from "@/lib/config";
import { FAQItem } from "@/lib/data";

interface SEOProps {
  type: "Organization" | "Product" | "FAQPage" | "Article";
  data?: any;
}

export default function SchemaMarkup({ type, data }: SEOProps) {
  let schemaData: any = {};

  if (type === "Organization") {
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.url,
      "logo": `${SITE_CONFIG.url}/logo.png`,
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": SITE_CONFIG.contact.whatsappFormatted,
        "contactType": "customer service",
        "areaServed": ["US", "CA"],
        "availableLanguage": ["en", "fr", "es"]
      },
      "sameAs": [
        SITE_CONFIG.socials.whatsapp,
        SITE_CONFIG.socials.telegram
      ]
    };
  }

  if (type === "Product") {
    const plans: Plan[] = data;
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Product",
      "name": `${SITE_CONFIG.name} Premium Subscription`,
      "description": SITE_CONFIG.description,
      "brand": {
        "@type": "Brand",
        "name": SITE_CONFIG.name
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "1240"
      },
      "offers": {
        "@type": "AggregateOffer",
        "offerCount": plans.length,
        "lowPrice": Math.min(...plans.filter(p => p.price > 0).map(p => p.price)),
        "highPrice": Math.max(...plans.map(p => p.price)),
        "priceCurrency": "USD",
        "offers": plans.map(p => ({
          "@type": "Offer",
          "name": p.name,
          "price": p.price,
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock",
          "url": `${SITE_CONFIG.url}/pricing`
        }))
      }
    };
  }

  if (type === "FAQPage") {
    const faqs: FAQItem[] = data;
    schemaData = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(f => ({
        "@type": "Question",
        "name": f.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": f.answer
        }
      }))
    };
  }

  if (type === "Article") {
    // Data expected: { title, description, datePublished, author, image }
    const articleData: any = data;
    schemaData = {
      "@context": "https://schema.org",
      "@type": "Article",
      "headline": articleData.title,
      "description": articleData.description,
      "datePublished": articleData.datePublished,
      "dateModified": articleData.dateModified,
      "author": {
        "@type": "Organization",
        "name": SITE_CONFIG.name
      },
      "image": articleData.image,
      "publisher": {
        "@type": "Organization",
        "name": SITE_CONFIG.name,
        "logo": `${SITE_CONFIG.url}/logo.png`
      }
    };
  }

  return (
    <Script
      id={`schema-${type.toLowerCase()}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
