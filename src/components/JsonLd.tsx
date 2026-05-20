interface JsonLdProps {
  data: object | object[];
}

/**
 * Renders one or more JSON-LD blocks. Uses a plain <script> tag (not next/script)
 * so the structured data is present in the static HTML for crawlers.
 */
export default function JsonLd({ data }: JsonLdProps) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
