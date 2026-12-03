import type { Metadata } from "next";
import { History, Landmark, Send, Wallet } from "lucide-react";
import PhoneMockup from "@/components/PhoneMockup";
import ProductPage from "@/components/ProductPage";

export const metadata: Metadata = {
  title: "USD wallet",
  description:
    "A self-custody USD wallet on a global payment rail. Add cash, send abroad, pay locally and spend with virtual cards.",
  alternates: { canonical: "/wallets" },
};

export default function WalletsPage() {
  return (
    <ProductPage
      title="A USD wallet that stays in your control."
      intro="Keep your money in US dollars on a global payment rail. You hold the keys, so you decide when it moves. Add cash, send it onward or spend it with a virtual card."
      visual={<PhoneMockup toast={false} />}
      featuresTitle="Dollars, without the complicated parts."
      features={[
        {
          title: "Hold dollars",
          body: "Keep savings or business funds in US dollars, a currency most of the world prices in.",
          Icon: Wallet,
        },
        {
          title: "Add money from your bank",
          body: "Fund your wallet by bank transfer and watch the balance update in the app.",
          Icon: Landmark,
        },
        {
          title: "Send from the same balance",
          body: "Pay family, suppliers or contractors abroad without moving money between accounts first.",
          Icon: Send,
        },
        {
          title: "See every movement",
          body: "A clear history of deposits, transfers and card payments, each with its own reference.",
          Icon: History,
        },
      ]}
      faq={[
        {
          q: "Who can open a wallet?",
          a: "Anyone who passes identity verification in a country we support. We're opening region by region, so download the app to see if your country is open.",
        },
        {
          q: "Does the wallet have a monthly fee?",
          a: "No. Opening and holding a wallet is free. You pay a fee when you send money or create a virtual card. See the pricing page for details.",
        },
        {
          q: "Can I use it for my business?",
          a: "Business use is on our roadmap. Email us with what you need, or look at the developer docs to connect your own systems.",
        },
      ]}
      ctaTitle="Open your USD wallet first."
    />
  );
}
