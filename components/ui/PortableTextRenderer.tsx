import { PortableText } from "@portabletext/react";

interface PortableTextRendererProps {
  value: unknown[];
}

export function PortableTextRenderer({ value }: PortableTextRendererProps) {
  return (
    <PortableText
      value={value as any}
      components={{
        block: {
          normal: ({ children }) => <p className="mt-4 text-[var(--text-secondary)] leading-7">{children}</p>,
          h2: ({ children }) => <h2 className="mt-8 text-2xl font-semibold">{children}</h2>,
          h3: ({ children }) => <h3 className="mt-6 text-xl font-semibold">{children}</h3>,
        },
      }}
    />
  );
}
