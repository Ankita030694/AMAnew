import { creditCardBanks } from "@/data/creditCardBanks";
import { statesData } from "@/data/statesData";
import { notFound } from "next/navigation";
import { getBankStateSettlementSEO } from "@/lib/seo";
import BankSettlementTemplate from "../BankSettlementTemplate";

export async function generateStaticParams() {
  const params: { slug: string; "state-slug": string }[] = [];
  creditCardBanks.forEach((bank) => {
    statesData.forEach((state) => {
      params.push({ slug: bank.slug, "state-slug": state.slug });
    });
  });
  return params;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; "state-slug": string }> }) {
  const { slug, "state-slug": stateSlug } = await params;
  const bank = creditCardBanks.find((b) => b.slug === slug);
  const state = statesData.find((s) => s.slug === stateSlug);

  if (!bank || !state) return {};

  const { title, description } = getBankStateSettlementSEO(bank.name, state.name, slug, stateSlug, true);

  return {
    title,
    description,
    robots: {
      index: false,
      follow: true,
      nocache: false,
      googleBot: {
        index: false,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: `https://www.amalegalsolutions.com/credit-card-settlement/${bank.slug}/${state.slug}`,
    },
  };
}

export default async function CreditCardBankStateSettlementPage({ params }: { params: Promise<{ slug: string; "state-slug": string }> }) {
  const { slug, "state-slug": stateSlug } = await params;
  const bank = creditCardBanks.find((b) => b.slug === slug);
  const state = statesData.find((s) => s.slug === stateSlug);

  if (!bank || !state) {
    notFound();
  }

  return <BankSettlementTemplate bank={bank} state={state} />;
}
