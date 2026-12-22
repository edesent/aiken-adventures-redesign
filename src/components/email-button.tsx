"use client";

type EmailButtonProps = {
  user: string;
  domain: string;
  subject?: string;
  className?: string;
  children: React.ReactNode;
};

/**
 * Opens the visitor's mail app. The address is only assembled on click, so the
 * served HTML never contains it for a scraper to harvest.
 */
export function EmailButton({ user, domain, subject, className = "button large", children }: EmailButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
        window.location.href = `mailto:${user}@${domain}${query}`;
      }}
    >
      {children}
    </button>
  );
}
