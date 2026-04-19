import Link from "next/link";

interface IndustryCardProps {
  name: string;
  challenge: string;
  href: string;
}

export function IndustryCard({ name, challenge, href }: IndustryCardProps) {
  return (
    <Link href={href} className="card block p-5 transition hover:border-[var(--border-hover)]">
      <h3 className="text-lg font-medium">{name}</h3>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">{challenge}</p>
    </Link>
  );
}
