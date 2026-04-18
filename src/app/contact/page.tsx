"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MessageCircle,
  MapPin,
  Send,
  ExternalLink,
} from "lucide-react";
import { AnimatedSection } from "@/components/ui/animated-section";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    message: "",
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    alert(
      `Thank you, ${formData.name}! We've received your message and will get back to you within 24 hours.`
    );
    setFormData({ name: "", email: "", type: "", message: "" });
  };

  const inputStyles = {
    width: "100%",
    padding: "0.875rem 1.25rem",
    backgroundColor: "var(--color-cream)",
    border: "1.5px solid var(--color-border)",
    borderRadius: "0.5rem",
    fontSize: "0.9375rem",
    color: "var(--color-ink)",
    outline: "none",
    transition: "border-color 0.25s ease",
  } as const;

  const labelStyles = {
    display: "block",
    fontSize: "0.8125rem",
    fontWeight: 600 as const,
    letterSpacing: "0.05em",
    textTransform: "uppercase" as const,
    color: "var(--color-earth)",
    marginBottom: "0.5rem",
  };

  return (
    <main className="page-enter">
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
                Get in Touch
              </p>
              <h1
                className="text-display"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.5rem",
                }}
              >
                Contact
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
                Questions about our food, your order, or just want to say hello?
                We&rsquo;d love to hear from you.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Two-Column Layout */}
      <section style={{ backgroundColor: "var(--color-cream-dark)" }}>
        <div className="container-wide section-spacing">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-16">

            {/* Left: Contact Form */}
            <AnimatedSection>
              <div
                style={{
                  backgroundColor: "var(--color-cream)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "1rem",
                  padding: "2.5rem",
                }}
              >
                <h2
                  className="text-h3"
                  style={{
                    color: "var(--color-ink)",
                    marginBottom: "0.75rem",
                  }}
                >
                  Send us a message
                </h2>
                <p
                  style={{
                    color: "var(--color-stone)",
                    fontSize: "0.9375rem",
                    lineHeight: 1.6,
                    marginBottom: "2rem",
                  }}
                >
                  Fill out the form below and we&rsquo;ll get back to you within
                  24 hours.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 [&>:nth-child(3)]:col-span-full [&>:nth-child(4)]:col-span-full">

                    {/* Name */}
                    <div>
                      <label htmlFor="name" style={labelStyles}>
                        Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        style={inputStyles}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" style={labelStyles}>
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        style={inputStyles}
                      />
                    </div>

                    {/* Message Type */}
                    <div>
                      <label htmlFor="type" style={labelStyles}>
                        What&rsquo;s this about?
                      </label>
                      <select
                        id="type"
                        required
                        value={formData.type}
                        onChange={(e) =>
                          setFormData({ ...formData, type: e.target.value })
                        }
                        style={{
                          ...inputStyles,
                          appearance: "none",
                          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                          backgroundRepeat: "no-repeat",
                          backgroundPosition: "right 1rem center",
                          paddingRight: "2.5rem",
                          cursor: "pointer",
                        }}
                      >
                        <option value="" disabled>
                          Select a topic
                        </option>
                        <option value="order">Order enquiry</option>
                        <option value="product">Product question</option>
                        <option value="feeding">Feeding advice</option>
                        <option value="wholesale">Wholesale / stockist</option>
                        <option value="press">Press / media</option>
                        <option value="other">Something else</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" style={labelStyles}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={5}
                        placeholder="Tell us how we can help..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        style={{
                          ...inputStyles,
                          resize: "vertical",
                          minHeight: "8rem",
                        }}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    style={{
                      marginTop: "2rem",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      width: "100%",
                      justifyContent: "center",
                    }}
                  >
                    <Send style={{ width: "1rem", height: "1rem" }} />
                    Send Message
                  </button>
                </form>
              </div>
            </AnimatedSection>

            {/* Right: Contact Info */}
            <AnimatedSection delay={150}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "2.5rem",
                }}
              >
                {/* Quick Contact */}
                <div>
                  <h3
                    className="text-h4"
                    style={{
                      color: "var(--color-ink)",
                      marginBottom: "1.5rem",
                    }}
                  >
                    Reach us directly
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "1.25rem",
                    }}
                  >
                    {/* Email */}
                    <a
                      href="mailto:hello@kindredpet.co"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        textDecoration: "none",
                        color: "var(--color-ink)",
                        padding: "1rem 1.25rem",
                        borderRadius: "0.75rem",
                        backgroundColor: "var(--color-cream)",
                        border: "1px solid var(--color-border)",
                        transition: "border-color 0.25s ease",
                      }}
                    >
                      <div
                        style={{
                          width: "2.5rem",
                          height: "2.5rem",
                          borderRadius: "0.5rem",
                          backgroundColor: "var(--color-terracotta-light)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Mail
                          style={{
                            width: "1.125rem",
                            height: "1.125rem",
                            color: "var(--color-terracotta)",
                          }}
                        />
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            color: "var(--color-warm-gray)",
                            marginBottom: "0.125rem",
                          }}
                        >
                          Email
                        </p>
                        <p style={{ fontSize: "0.9375rem", fontWeight: 500 }}>
                          hello@kindredpet.co
                        </p>
                      </div>
                    </a>

                    {/* Phone */}
                    <a
                      href="tel:+60321234567"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        textDecoration: "none",
                        color: "var(--color-ink)",
                        padding: "1rem 1.25rem",
                        borderRadius: "0.75rem",
                        backgroundColor: "var(--color-cream)",
                        border: "1px solid var(--color-border)",
                        transition: "border-color 0.25s ease",
                      }}
                    >
                      <div
                        style={{
                          width: "2.5rem",
                          height: "2.5rem",
                          borderRadius: "0.5rem",
                          backgroundColor: "var(--color-terracotta-light)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Phone
                          style={{
                            width: "1.125rem",
                            height: "1.125rem",
                            color: "var(--color-terracotta)",
                          }}
                        />
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            color: "var(--color-warm-gray)",
                            marginBottom: "0.125rem",
                          }}
                        >
                          Phone
                        </p>
                        <p style={{ fontSize: "0.9375rem", fontWeight: 500 }}>
                          +603 2123 4567
                        </p>
                      </div>
                    </a>

                    {/* WhatsApp */}
                    <a
                      href="https://wa.me/60123456789"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1rem",
                        textDecoration: "none",
                        color: "var(--color-ink)",
                        padding: "1rem 1.25rem",
                        borderRadius: "0.75rem",
                        backgroundColor: "var(--color-cream)",
                        border: "1px solid var(--color-border)",
                        transition: "border-color 0.25s ease",
                      }}
                    >
                      <div
                        style={{
                          width: "2.5rem",
                          height: "2.5rem",
                          borderRadius: "0.5rem",
                          backgroundColor: "var(--color-sage)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <MessageCircle
                          style={{
                            width: "1.125rem",
                            height: "1.125rem",
                            color: "white",
                          }}
                        />
                      </div>
                      <div>
                        <p
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            color: "var(--color-warm-gray)",
                            marginBottom: "0.125rem",
                          }}
                        >
                          WhatsApp
                        </p>
                        <p style={{ fontSize: "0.9375rem", fontWeight: 500 }}>
                          +6012 345 6789
                        </p>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Address */}
                <div
                  style={{
                    padding: "1.5rem",
                    borderRadius: "0.75rem",
                    backgroundColor: "var(--color-cream)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "1rem",
                    }}
                  >
                    <div
                      style={{
                        width: "2.5rem",
                        height: "2.5rem",
                        borderRadius: "0.5rem",
                        backgroundColor: "var(--color-terracotta-light)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "0.125rem",
                      }}
                    >
                      <MapPin
                        style={{
                          width: "1.125rem",
                          height: "1.125rem",
                          color: "var(--color-terracotta)",
                        }}
                      />
                    </div>
                    <div>
                      <p
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                          color: "var(--color-warm-gray)",
                          marginBottom: "0.5rem",
                        }}
                      >
                        Office
                      </p>
                      <p
                        style={{
                          fontSize: "0.9375rem",
                          lineHeight: 1.7,
                          color: "var(--color-stone)",
                        }}
                      >
                        Kindred Pet Food Sdn Bhd
                        <br />
                        Level 12, Menara ABC
                        <br />
                        Jalan Ampang
                        <br />
                        50450 Kuala Lumpur, Malaysia
                      </p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div>
                  <h3
                    className="text-h4"
                    style={{
                      color: "var(--color-ink)",
                      marginBottom: "1rem",
                    }}
                  >
                    Follow along
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      gap: "0.75rem",
                    }}
                  >
                    {[
                      {
                        href: "https://instagram.com/kindredpet",
                        label: "Instagram",
                        text: "IG",
                      },
                      {
                        href: "https://facebook.com/kindredpet",
                        label: "Facebook",
                        text: "FB",
                      },
                      {
                        href: "https://tiktok.com/@kindredpet",
                        label: "TikTok",
                        text: "TT",
                      },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        title={social.label}
                        style={{
                          width: "3rem",
                          height: "3rem",
                          borderRadius: "0.5rem",
                          backgroundColor: "var(--color-cream)",
                          border: "1px solid var(--color-border)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--color-stone)",
                          textDecoration: "none",
                          transition: "all 0.25s ease",
                          fontSize: "0.8125rem",
                          fontWeight: 700,
                          letterSpacing: "0.025em",
                        }}
                      >
                        {social.text}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Operating Hours */}
                <div
                  style={{
                    padding: "1.5rem",
                    borderRadius: "0.75rem",
                    backgroundColor: "var(--color-sand)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <p
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      color: "var(--color-earth)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    Response times
                  </p>
                  <p
                    style={{
                      fontSize: "0.9375rem",
                      lineHeight: 1.7,
                      color: "var(--color-stone)",
                    }}
                  >
                    We reply to emails within 24 hours on business days.
                    WhatsApp messages are typically answered within 2 hours
                    during operating hours (Mon&ndash;Fri, 9am&ndash;6pm MYT).
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Bottom FAQ Link */}
      <section
        style={{
          backgroundColor: "var(--color-sand)",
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
              <p
                className="text-label"
                style={{
                  color: "var(--color-earth)",
                  marginBottom: "1rem",
                }}
              >
                Quick answers
              </p>
              <h2
                className="text-h2"
                style={{
                  color: "var(--color-ink)",
                  marginBottom: "1.25rem",
                }}
              >
                Looking for quick answers?
              </h2>
              <p
                style={{
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  color: "var(--color-stone)",
                  marginBottom: "2rem",
                }}
              >
                Check our FAQ for answers to the most common questions about our
                products, delivery, and feeding guidelines.
              </p>
              <Link href="/faq" className="btn-secondary">
                Browse FAQ
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </main>
  );
}
