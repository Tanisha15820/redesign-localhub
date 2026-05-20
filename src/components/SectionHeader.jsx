

import Reveal from "./Reveal";

export default function SectionHeader({
  tag,
  title,
  highlight,
  endText,
  subtitle,
  theme = "dark", // "dark" | "light"
}) {
  const isDark = theme === "dark";

  return (
    <div className="bs-header">

      {/* Tag pill */}
      <Reveal>
        <div
          className="bs-pill"
          style={{
            background: isDark
              ? "rgba(32,150,243,0.12)"
              : "rgba(32,150,243,0.08)",
            border: isDark
              ? "1px solid rgba(32,150,243,0.30)"
              : "1px solid rgba(32,150,243,0.25)",
          }}
        >
          <span className="bs-pill-dot" />
          <span className="bs-pill-text">{tag}</span>
        </div>
      </Reveal>

      {/* Heading */}
      <Reveal delay={120}>
        <h2
          className="bs-headline"
          style={{ color: isDark ? "var(--white)" : "var(--dark)" }}
        >
          {title} <em>{highlight}</em> {endText}
        </h2>
      </Reveal>

      {/* Subtitle */}
      {subtitle && (
        <Reveal delay={240}>
          <p
            className="bs-subline"
            style={{
              color: isDark
                ? "rgba(255,255,255,0.55)"
                : "rgba(22,22,63,0.55)",
            }}
          >
            {subtitle}
          </p>
        </Reveal>
      )}

    </div>
  );
}