import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";
import { AccordionItem } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Kindred pet food, feeding guidelines, delivery, and our company.",
};

const faqCategories = [
  {
    title: "Product",
    questions: [
      {
        q: "What makes Kindred different from other premium pet food brands?",
        a: "Every Kindred recipe is slow-baked at 90\u00b0C for 18 hours \u2014 a process that preserves nutrients that conventional high-temperature extrusion destroys. We use only whole-food, human-grade ingredients sourced from verified farms in New Zealand and Australia. No fillers, no by-products, no artificial anything.",
      },
      {
        q: "Are your ingredients really human-grade?",
        a: "Yes. Every ingredient we use meets human consumption standards before it enters our kitchen. We work directly with farms and suppliers who hold food safety certifications at the human-grade level. Our manufacturing facility is also certified to produce human-grade food.",
      },
      {
        q: "Is Kindred suitable for dogs with allergies or sensitivities?",
        a: "Many of our recipes are formulated with limited ingredients to reduce the risk of triggering food sensitivities. Our single-protein recipes \u2014 like Free-Range Duck and Grass-Fed Lamb \u2014 are particularly well suited for dogs with known allergies. We recommend consulting your vet for specific dietary concerns.",
      },
      {
        q: "Do you use any artificial preservatives or additives?",
        a: "Never. Our slow-baking process naturally reduces moisture content, which extends shelf life without the need for artificial preservatives. We use mixed tocopherols (natural vitamin E) as the sole preservative in our foods.",
      },
    ],
  },
  {
    title: "Feeding",
    questions: [
      {
        q: "How much should I feed my dog?",
        a: "Feeding amounts vary based on your dog\u2019s weight, age, breed, and activity level. Each bag includes a detailed feeding guide, and you can use our online feeding calculator for a personalised recommendation. As a general rule, we suggest starting with the recommended amount and adjusting based on your dog\u2019s body condition over 2\u20134 weeks.",
      },
      {
        q: "Can I mix Kindred with raw or fresh food?",
        a: "Absolutely. Many pet parents use Kindred as a base and supplement with fresh proteins, bone broth, or raw food. Because our recipes are nutritionally complete, any additions are a bonus. Just adjust the portion of Kindred accordingly to avoid overfeeding.",
      },
      {
        q: "How should I transition my dog to Kindred?",
        a: "We recommend a gradual transition over 7\u201310 days. Start by mixing 25% Kindred with 75% of your current food, and slowly increase the ratio. This gives your dog\u2019s digestive system time to adjust. Most dogs transition smoothly, but if you notice any digestive upset, slow down the process.",
      },
    ],
  },
  {
    title: "Delivery",
    questions: [
      {
        q: "Where do you deliver?",
        a: "We currently deliver across Peninsular Malaysia, with East Malaysia delivery available for select areas. All orders ship from our warehouse in Shah Alam. Delivery typically takes 2\u20134 business days for Klang Valley and 4\u20137 business days for other states.",
      },
      {
        q: "Is there a minimum order for free delivery?",
        a: "Orders above RM150 qualify for free standard delivery within Peninsular Malaysia. For orders below that threshold, a flat shipping fee of RM12 applies. Visit our shop for full delivery details and current promotions.",
      },
      {
        q: "Can I subscribe for regular deliveries?",
        a: "Yes. Our subscription plans let you set a delivery cadence \u2014 every 2, 4, or 6 weeks \u2014 so you never run out. Subscribers save 10% on every order and can pause, skip, or cancel anytime. Visit our shop to set up your subscription.",
      },
      {
        q: "What if my order arrives damaged?",
        a: "We take packaging seriously, but if something arrives damaged, reach out to us within 48 hours with photos and we\u2019ll send a replacement at no cost. Contact us at hello@kindredpet.co or via WhatsApp.",
      },
    ],
  },
  {
    title: "Our Company",
    questions: [
      {
        q: "Where is Kindred based?",
        a: "Kindred is headquartered in Kuala Lumpur, Malaysia. Our recipes are developed in collaboration with veterinary nutritionists and food scientists, and our food is manufactured in a certified facility that meets international food safety standards.",
      },
      {
        q: "Are you a certified B Corp?",
        a: "We\u2019re currently in the process of B Corp certification. Sustainability and ethical sourcing have been core to our operations since day one \u2014 from our carbon-neutral shipping to our partnerships with regenerative farms. We aim to complete certification by end of 2026.",
      },
      {
        q: "Can I visit your facility?",
        a: "We run periodic open-kitchen events for our community. These are intimate tours where you can see our slow-baking process firsthand, meet the team, and ask questions. Sign up for our newsletter to be notified of upcoming events.",
      },
    ],
  },
];

// Flatten all questions for structured data
const allQuestions = faqCategories.flatMap((cat) => cat.questions);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allQuestions.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function FAQPage() {
  return (
    <main className="page-enter">
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section
        style={{
          backgroundColor: "var(--color-cream)",
          borderBottom: "1px solid var(--color-border)",
        }}
      >
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              style={{
                maxWidth: "48rem",
                marginInline: "auto",
                textAlign: "center",
              }}
            >
              <p
                className="text-label"
                style={{
                  color: "var(--color-terracotta)",
                  marginBottom: "1rem",
                }}
              >
                Support
              </p>
              <h1
                className="text-display"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.5rem",
                }}
              >
                Frequently Asked Questions
              </h1>
              <p
                style={{
                  fontSize: "1.125rem",
                  lineHeight: 1.7,
                  color: "var(--color-stone)",
                  maxWidth: "36rem",
                  marginInline: "auto",
                }}
              >
                Everything you need to know about Kindred, our food, and how we
                do things differently.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Content */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-narrow section-spacing">
          {faqCategories.map((category, catIndex) => (
            <AnimatedSection key={category.title} delay={catIndex * 100}>
              <div style={{ marginBottom: catIndex < faqCategories.length - 1 ? "4rem" : 0 }}>
                {/* Category Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  <h2
                    className="text-h3"
                    style={{ color: "var(--color-ink)" }}
                  >
                    {category.title}
                  </h2>
                  <div
                    style={{
                      flex: 1,
                      height: "1px",
                      backgroundColor: "var(--color-border)",
                    }}
                  />
                </div>

                {/* Questions */}
                <div>
                  {category.questions.map((item, qIndex) => (
                    <AccordionItem
                      key={qIndex}
                      title={item.q}
                      defaultOpen={catIndex === 0 && qIndex === 0}
                    >
                      <p>{item.a}</p>
                      {category.title === "Delivery" &&
                        item.a.includes("Visit our shop") && (
                          <p style={{ marginTop: "1rem" }}>
                            <Link
                              href="/foods"
                              style={{
                                color: "var(--color-terracotta)",
                                fontWeight: 500,
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                              }}
                            >
                              Visit our shop
                              <ArrowRight
                                style={{
                                  display: "inline",
                                  width: "0.875rem",
                                  height: "0.875rem",
                                  marginLeft: "0.25rem",
                                  verticalAlign: "middle",
                                }}
                              />
                            </Link>
                          </p>
                        )}
                    </AccordionItem>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section
        className="section-dark"
        style={{
          borderTop: "1px solid var(--color-border)",
        }}
      >
        <div className="container-wide section-spacing">
          <AnimatedSection>
            <div
              style={{
                maxWidth: "40rem",
                marginInline: "auto",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "3.5rem",
                  height: "3.5rem",
                  borderRadius: "9999px",
                  backgroundColor: "var(--color-terracotta)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginInline: "auto",
                  marginBottom: "2rem",
                }}
              >
                <Mail
                  style={{
                    width: "1.25rem",
                    height: "1.25rem",
                    color: "var(--color-cream)",
                  }}
                />
              </div>
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-cream)",
                  marginBottom: "1rem",
                }}
              >
                Still have questions?
              </h2>
              <p
                style={{
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  color: "var(--color-warm-gray)",
                  marginBottom: "2.5rem",
                }}
              >
                Our team is here to help. Reach out and we&rsquo;ll get back to
                you within 24 hours.
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "center",
                  gap: "1rem",
                }}
              >
                <Link href="/contact" className="btn-primary">
                  Contact Us
                </Link>
                <a
                  href="https://wa.me/60123456789"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}
