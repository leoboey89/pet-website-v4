import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feeding Calculator",
  description:
    "Find the perfect daily portion for your dog. Our feeding calculator provides personalised recommendations based on weight, life stage, and activity level.",
};

export default function FeedingCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
