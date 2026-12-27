import { site } from "@/lib/content";

const PATHS: Record<string, string> = {
  YouTube:
    "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z",
  Instagram:
    "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3c1.3-.1 1.6-.1 4.8-.1ZM12 6.9a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2Zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6Zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z",
  Facebook:
    "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z",
  TikTok:
    "M15.4 2h3.1c.3 2 1.3 3.6 3.5 4.3v3.2a8.8 8.8 0 0 1-3.5-1.2v7.5a6.2 6.2 0 1 1-6.2-6.2h.8v3.3a3 3 0 1 0 2.3 2.9V2Z",
  Twitter:
    "M18.2 2.3h3.3l-7.2 8.3 8.5 11.2h-6.7l-5.2-6.8-6 6.8H1.6l7.7-8.8L1.2 2.3h6.8l4.7 6.2 5.5-6.2Zm-1.2 17.5h1.8L7 4.2H5l12 15.6Z",
  LinkedIn:
    "M20.4 20.4h-3.5v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1ZM7.1 20.4H3.6V9h3.5v11.4Z",
};

export function SocialIcon({name,size=24}:{name:string;size?:number}){
  return <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true"><path d={PATHS[name]??""} fill="currentColor"/></svg>;
}

export function SocialIcons() {
  return (
    <div className="social-links">
      {site.socials.map((social) => (
        <a key={social.label} href={social.href} aria-label={social.label} rel="noopener noreferrer" target="_blank">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d={PATHS[social.label] ?? ""} fill="currentColor" />
          </svg>
        </a>
      ))}
    </div>
  );
}
