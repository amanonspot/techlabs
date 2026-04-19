import styles from "@/styles/components/Hero.module.css";
import { ButtonLink } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { SplitText } from "@/components/ui/SplitText";

interface HeroSectionProps {
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  backgroundType: "video" | "gradient" | "webgl";
  backgroundSrc?: string;
}

export function HeroSection({
  headline,
  subheadline,
  primaryCta,
  secondaryCta,
  backgroundType,
  backgroundSrc,
}: HeroSectionProps) {
  return (
    <section aria-label="Hero" role="banner" className={styles.hero}>
      <div className={styles.bg}>
        {backgroundType === "video" && backgroundSrc ? (
          <video autoPlay muted loop playsInline className="h-full w-full object-cover opacity-25">
            <source src={backgroundSrc} type="video/mp4" />
          </video>
        ) : null}
      </div>

      <div className={`container ${styles.content}`}>
        <span className={styles.badge}>Digital systems for ambitious teams</span>
        <SplitText text={headline} className={styles.h1} />
        <ScrollReveal delay={200}>
          <p className={styles.sub}>{subheadline}</p>
        </ScrollReveal>
        <ScrollReveal delay={400}>
          <div className={styles.ctaRow}>
            <ButtonLink href={primaryCta.href} magnetic>
              {primaryCta.label}
            </ButtonLink>
            <ButtonLink href={secondaryCta.href} variant="outline">
              {secondaryCta.label}
            </ButtonLink>
          </div>
        </ScrollReveal>
        <div className={styles.scroll}>↓ Scroll</div>
      </div>
    </section>
  );
}
