import React from "react";
import { Metadata } from "next";
import JammuKashmirBankingClient from "./JammuKashmirBankingClient";

export const metadata: Metadata = {
  title: "Banking & Finance Services in Jammu & Kashmir | AMA Legal",
  description:
    "Banking and finance legal services in Jammu & Kashmir. Expert counsel on SARFAESI, horticulture loans, NBFC registration, and DRT matters with AMA Legal.",
  keywords: [
    "Banking and Finance Services Jammu Kashmir",
    "NBFC Registration Jammu",
    "Horticulture Loan Lawyer Kashmir",
    "SARFAESI Act J&K Article 370",
    "DRT Lawyer Jammu",
    "Apple Orchard Loan Finance",
    "J&K Industrial Policy Subsidy",
    "Debt Recovery Tribunal Chandigarh",
    "Finance Company Registration Srinagar",
    "PMEGP Loan Consultant J&K",
  ],
  openGraph: {
    title: "Banking & Finance Services in Jammu & Kashmir | AMA Legal",
    description:
      "Banking and finance legal services in Jammu & Kashmir. Expert counsel on SARFAESI, horticulture loans, NBFC registration, and DRT matters with AMA Legal.",
    url: "https://www.amalegalsolutions.com/services/banking-and-finance/jammu-and-kashmir",
    siteName: "AMA Legal Solutions",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://www.amalegalsolutions.com/services/banking-and-finance/jammu-and-kashmir/og-image.png", // Placeholder
        width: 1200,
        height: 630,
        alt: "Banking and Finance Services Jammu Kashmir",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Banking & Finance Services in Jammu & Kashmir | AMA Legal",
    description:
      "Banking and finance legal services in Jammu & Kashmir. Expert counsel on SARFAESI, horticulture loans, NBFC registration, and DRT matters with AMA Legal.",
  },
  alternates: {
    canonical: "https://www.amalegalsolutions.com/services/banking-and-finance/jammu-and-kashmir",
  },
};

const JammuKashmirBankingPage = () => {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.amalegalsolutions.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Services",
        "item": "https://www.amalegalsolutions.com/services",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Banking & Finance",
        "item": "https://www.amalegalsolutions.com/services/banking-and-finance",
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Jammu & Kashmir",
        "item": "https://www.amalegalsolutions.com/services/banking-and-finance/jammu-and-kashmir",
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Banking and Finance Legal Services in Jammu & Kashmir",
    "description":
      "Comprehensive legal guide for banking and finance entities in J&K. Covering SARFAESI post-370, NBFC registration, Horticulture finance, and DRT Chandigarh.",
    "author": {
      "@type": "Organization",
      "name": "AMA Legal Solutions",
      "url": "https://www.amalegalsolutions.com",
    },
    "publisher": {
      "@type": "Organization",
      "name": "AMA Legal Solutions",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.amalegalsolutions.com/ama-legal-solutions-logo.png",
      },
    },
    "datePublished": "2025-11-27",
    "dateModified": "2025-11-27",
  };

  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Banking and Finance Legal Services Jammu & Kashmir",
    "image": "https://www.amalegalsolutions.com/services/3.png",
    "description": "Expert legal registration and compliance services for financial institutions in Jammu & Kashmir.",
    "brand": {
      "@type": "Brand",
      "name": "AMA Legal Solutions",
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.6",
      "reviewCount": "166",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      
      <JammuKashmirBankingClient />
    </>
  );
};

export default JammuKashmirBankingPage;


