import type { Faq } from '@/data/faqs';

interface FAQProps {
  items: Faq[];
}

/** Accessible, zero-JS accordion built on native <details>/<summary>. */
export default function FAQ({ items }: FAQProps) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details key={f.question} className="faq__item">
          <summary>{f.question}</summary>
          <div className="faq__answer">
            <p>{f.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
