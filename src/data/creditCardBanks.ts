export type BankTier = 1 | 2 | 3;

/* Facts from the issuer's own published card terms (checked 22 December 2026). Leave out if not checked. */
export interface CardTerms {
  issuer: string;
  /** Interest per month on unpaid dues */
  interest: string;
  url: string;
  /** Official escalation contact for complaints */
  contact: string;
  /** The terms let the bank adjust card dues from the customer's other accounts with it */
  setOff?: boolean;
}

export interface CreditCardBank {
  name: string;
  slug: string;
  tier: BankTier;
  /** Shown on the bank page. Only add a fact that can be checked in the bank's own documents. */
  uniqueBankStrategy?: string;
  cardTerms?: CardTerms;
}

export const creditCardBanks: CreditCardBank[] = [
  {
    name: "HDFC",
    slug: "hdfc",
    tier: 1,
    cardTerms: {
      issuer: "HDFC Bank",
      interest: "3.75% on most cards",
      url: "https://www.hdfc.bank.in/content/dam/hdfcbankpws/in/en/personal-banking/discover-products/cards/credit-cards/personal-mitc/mitc-in-english.pdf",
      contact: "customerservices.cards@hdfc.bank.in",
      setOff: true,
    },
  },
  {
    name: "SBI",
    slug: "sbi",
    tier: 1,
    uniqueBankStrategy: "SBI Card is a separate finance company (NBFC), not a department of State Bank of India. SBI Card decides on your settlement, and RBI's separate NBFC directions apply to it.",
    cardTerms: {
      issuer: "SBI Card",
      interest: "Up to 3.75%",
      url: "https://www.sbicard.com/sbi-card-en/assets/docs/pdf/most-important-terms-and-conditions/mitc-english.pdf",
      contact: "nodalofficer@sbicard.com",
    },
  },
  {
    name: "ICICI",
    slug: "icici",
    tier: 1,
    cardTerms: {
      issuer: "ICICI Bank",
      interest: "3.75% on most cards",
      url: "https://www.icici.bank.in/managed-assets/docs/personal/cards/mitc_cc.pdf",
      contact: "Complaint form on icici.bank.in",
    },
  },
  {
    name: "Axis",
    slug: "axis",
    tier: 1,
    uniqueBankStrategy: "Axis Bank's terms say that if you choose a compromise settlement, the credit bureaus will be told the account is \"settled\".",
    cardTerms: {
      issuer: "Axis Bank",
      interest: "3.75% on most cards",
      url: "https://www.axis.bank.in/docs/default-source/default-document-library/mitc-credit-cards.pdf",
      contact: "nodal.officer@axis.bank.in",
      setOff: true,
    },
  },
  {
    name: "Kotak",
    slug: "kotak",
    tier: 1,
    cardTerms: {
      issuer: "Kotak Mahindra Bank",
      interest: "Up to 3.75%",
      url: "https://www.kotak.bank.in/content/dam/Kotak/Customer-Service/others/credit_card_tandc.pdf",
      contact: "nodalofficer@kotak.com",
      setOff: true,
    },
  },
  {
    name: "IndusInd",
    slug: "indusind",
    tier: 1,
    uniqueBankStrategy: "If the nodal officer does not reply within 7 days, IndusInd Bank's terms let you write to the principal nodal officer at pno@indusind.com.",
    cardTerms: {
      issuer: "IndusInd Bank",
      interest: "Up to 3.95%",
      url: "https://www.indusind.bank.in/content/dam/indusind-corporate/credit-cards/MITC_Premium.pdf",
      contact: "nodal.officer@indusind.com",
      setOff: true,
    },
  },
  { name: "Yes Bank", slug: "yes-bank", tier: 1 },
  {
    name: "IDFC First",
    slug: "idfc-first",
    tier: 1,
    uniqueBankStrategy: "If the first reply does not resolve it, IDFC FIRST Bank's terms give a second address: PNO@idfcfirstbank.com.",
    cardTerms: {
      issuer: "IDFC FIRST Bank",
      interest: "Up to 3.99%",
      url: "https://www.idfcfirst.bank.in/content/dam/idfcfirstbank/pdf/credit-card/MITC-Document-Customer.pdf",
      contact: "rno@idfcfirstbank.com",
      setOff: true,
    },
  },
  {
    name: "RBL",
    slug: "rbl",
    tier: 1,
    uniqueBankStrategy: "RBL Bank's terms say a settled account may be reported to credit bureaus as \"Settled\" or \"Settled for Less than Full Balance\".",
    cardTerms: {
      issuer: "RBL Bank",
      interest: "Up to 3.99%",
      url: "https://webassets.rbl.bank.in/document/html/credit-card/mitc.html",
      contact: "principalnodalofficer@rbl.bank.in",
    },
  },
  { name: "Amex", slug: "amex", tier: 1 },
  { name: "HSBC", slug: "hsbc", tier: 1 },
  { name: "Standard Chartered", slug: "standard-chartered", tier: 1 },
  { name: "DBS", slug: "dbs", tier: 1 },
  { name: "AU Bank", slug: "au-bank", tier: 1 },
  { name: "Bandhan", slug: "bandhan", tier: 1 },
  { name: "Bank of Baroda", slug: "bank-of-baroda", tier: 2 },
  { name: "PNB", slug: "pnb", tier: 2 },
  { name: "Canara", slug: "canara", tier: 2 },
  { name: "Union Bank", slug: "union-bank", tier: 2 },
  { name: "Federal Bank", slug: "federal-bank", tier: 2 },
  { name: "Karnataka Bank", slug: "karnataka-bank", tier: 2 },
  { name: "KVB", slug: "kvb", tier: 2 },
  { name: "South Indian Bank", slug: "south-indian-bank", tier: 2 },
  { name: "Indian Bank", slug: "indian-bank", tier: 2 },
  { name: "Bank of India", slug: "bank-of-india", tier: 2 },
  { name: "IDBI", slug: "idbi", tier: 2 },
  { name: "TMB", slug: "tmb", tier: 3 },
  { name: "City Union Bank", slug: "city-union-bank", tier: 3 },
  { name: "DCB", slug: "dcb", tier: 3 },
  { name: "Central Bank", slug: "central-bank", tier: 3 },
  { name: "IOB", slug: "iob", tier: 3 },
  { name: "UCO Bank", slug: "uco-bank", tier: 3 },
  { name: "Bank of Maharashtra", slug: "bank-of-maharashtra", tier: 3 },
  { name: "CSB", slug: "csb", tier: 3 },
  { name: "Punjab & Sind", slug: "punjab-and-sind", tier: 3 },
  { name: "Dhanlaxmi", slug: "dhanlaxmi", tier: 3 },
  { name: "J&K Bank", slug: "jandk-bank", tier: 3 },
  { name: "LIC Cards", slug: "lic-cards", tier: 3 },
  { name: "NESFB", slug: "nesfb", tier: 3 },
];
