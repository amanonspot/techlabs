import styles from "@/styles/components/Marquee.module.css";

interface MarqueeStripProps {
  items: string[];
  speed?: number;
  separator?: string;
}

export function MarqueeStrip({ items, speed = 30, separator = "·" }: MarqueeStripProps) {
  const doubled = [...items, ...items];

  return (
    <div className={styles.marquee} aria-hidden="true">
      <div className={styles.track} style={{ ["--duration" as string]: `${speed}s` }}>
        {doubled.map((item, index) => (
          <span key={`${item}-${index}`} className={styles.item}>
            {item} <span>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
