import React from "react";
import { Metadata } from "next";
import AssamBankingClient from "./AssamBankingClient";

export const metadata: Metadata = {
  title: "Banking and Finance Services in Assam | AMA Legal",
  description:
    "Banking and finance legal services in Assam. Expert guidance on NBFC compliance, microfinance laws, tea industry loans, and DRT Guwahati with AMA Legal.",
  keywords: [
    "Banking and Finance Services Assam",
    "NBFC Registration Guwahati",
    "Microfinance License Assam",
    "Assam Microfinance Act 2020",
    "DRT Lawyer Guwahati",
    "Tea Industry Finance Lawyer",
    "Assam Money Lenders Act License",
    "NEDFi Loan Consultant",
    "Debt Recovery Tribunal Guwahati",
    "Finance Company Registration Assam",
  ],
  openGraph: {
    title: "Banking and Finance Services in Assam | AMA Legal",
    description:
      "Banking and finance legal services in Assam. Expert guidance on NBFC compliance, microfinance laws, tea industry loans, and DRT Guwahati with AMA Legal.",
    url: "https://www.amalegalsolutions.com/services/banking-and-finance/assam",
    siteName: "AMA Legal Solutions",
    locale: "en_US",
    type: "article",
    images: [
      {
        url: "https://www.amalegalsolutions.com/services/banking-and-finance/assam/og-image.png", // Placeholder if no specific image
        width: 1200,
        height: 630,
        alt: "Banking and Finance Services Assam",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Banking and Finance Services in Assam | AMA Legal",
    description:
      "Banking and finance legal services in Assam. Expert guidance on NBFC compliance, microfinance laws, tea industry loans, and DRT Guwahati with AMA Legal.",
  },
  alternates: {
    canonical: "https://www.amalegalsolutions.com/services/banking-and-finance/assam",
  },
};

const page = () => {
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
        "name": "Assam",
        "item": "https://www.amalegalsolutions.com/services/banking-and-finance/assam",
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Banking and Finance Legal Services in Assam",
    "description":
      "Comprehensive legal guide for banking and finance entities in Assam. Covering Microfinance Regulation, NBFC registration, Tea Industry finance, and DRT Guwahati.",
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
    "name": "Banking and Finance Legal Services Assam",
    "image": "https://www.amalegalsolutions.com/services/3.png",
    "description": "Expert legal registration and compliance services for financial institutions in Assam.",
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
      
      <AssamBankingClient />
    </>
  );
};

export default page;


