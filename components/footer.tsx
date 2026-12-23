import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="shell grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-9">
          <h2 className="title-lg">Get in touch</h2>
          <a href={profile.linkedIn} className="button-primary mt-6">Message me on LinkedIn</a>
        </div>
        <ul className="flex gap-6 md:col-span-3 md:flex-col md:gap-2">
          {profile.links.map(({ label, href }) => (
            <li key={label}><a href={href} className="link">{label}</a></li>
          ))}
        </ul>
        <p className="text-sm text-quiet md:col-span-12">© {profile.name}</p>
      </div>
    </footer>
  );
}
