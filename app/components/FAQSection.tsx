"use client";
import { useState } from "react";
import { SITE_TEMPLATE, type FAQBlock, type FAQItemConfig } from "@/lib/template";
import "./FAQSection.css";

interface FAQSectionProps {
  heading?: string;
  subtitle?: string;
  items?: readonly FAQItemConfig[];
}

function renderBlock(block: FAQBlock, index: number) {
  if (block.type === "p") {
    return <p key={index}>{block.text}</p>;
  }
  if (block.type === "ol") {
    return (
      <ol key={index}>
        {block.items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ol>
    );
  }
  return (
    <ul key={index}>
      {block.items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function FAQSection({
  heading = SITE_TEMPLATE.faq.heading,
  subtitle = SITE_TEMPLATE.faq.subtitle,
  items = SITE_TEMPLATE.faq.items,
}: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (!items || items.length === 0) {
    return null;
  }

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="faq-section-container" aria-labelledby="faq-section-header">
      <div className="faq-section-header">
        <h2 id="faq-section-header">{heading}</h2>
        <p className="faq-section-subtitle">{subtitle}</p>
      </div>
      <ul className="faq-section-list">
        {items.map((item, i) => (
          <li key={i} className="faq-section-item">
            <button
              className="faq-section-question"
              id={`faq-question-${i}`}
              aria-controls={`faq-answer-${i}`}
              aria-expanded={openIndex === i}
              onClick={() => toggle(i)}
            >
              <span>{item.question}</span>
              <span className="faq-section-icon" aria-hidden="true">
                {openIndex === i ? "−" : "+"}
              </span>
            </button>
            <div
              id={`faq-answer-${i}`}
              className="faq-section-answer"
              role="region"
              aria-labelledby={`faq-question-${i}`}
              hidden={openIndex !== i}
            >
              {item.blocks.map((block, bIdx) => renderBlock(block, bIdx))}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
