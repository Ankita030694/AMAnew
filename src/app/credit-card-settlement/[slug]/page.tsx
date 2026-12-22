import { notFound } from "next/navigation";
import { creditCardBanks } from "@/data/creditCardBanks";
import BankSettlementTemplate from "./BankSettlementTemplate";
import { Metadata } from "next";
import { getBankSettlementSEO } from "@/lib/seo";

export async function generateStaticParams() {
  return creditCardBanks.map((bank) => ({
    slug: bank.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const bank = creditCardBanks.find((b) => b.slug === slug);
  
  if (!bank) {
    return {
      title: "Credit Card Settlement | AMA Legal Solutions",
      description: "Legal help with credit card settlement in India.",
    };
  }

  const { title, description } = getBankSettlementSEO(bank.name, slug, "Credit Card");

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.amalegalsolutions.com/credit-card-settlement/${bank.slug}`,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function BankCreditCardSettlementPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const bank = creditCardBanks.find((b) => b.slug === slug);

  if (!bank) {
    notFound();
  }

  return <BankSettlementTemplate bank={bank} />;
}
