import { profile } from "@/content/profile";

export function Portrait({ sizes, className, eager }: { sizes: string; className: string; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export: sizes are prebuilt
    <img
      src="/ved-960.webp"
      srcSet="/ved-480.webp 480w, /ved-960.webp 960w"
      sizes={sizes}
      width={960}
      height={1200}
      alt={profile.name}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      className={className}
    />
  );
}
