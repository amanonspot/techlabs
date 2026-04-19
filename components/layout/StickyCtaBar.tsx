import { ButtonLink } from "@/components/ui/Button";

export function StickyCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border)] bg-[var(--bg-surface)] p-3 lg:hidden">
      <ButtonLink href="/contact" className="w-full">
        Book a Call
      </ButtonLink>
    </div>
  );
}
