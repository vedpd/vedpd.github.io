import { profile } from "@/content/profile";

const link = "underline decoration-ivory/40 underline-offset-4 hover:decoration-ivory";

export function Footer() {
  return (
    <footer id="contact" className="bg-navy text-ivory">
      <div className="shell grid gap-10 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-9">
          <h2 className="title-lg">Get in touch</h2>
          <a href={profile.linkedIn} className={`mt-5 inline-block text-lg ${link}`}>
            Message me on LinkedIn
          </a>
        </div>
        <ul className="flex gap-6 md:col-span-3 md:flex-col md:gap-2">
          {profile.links.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className={link}>{label}</a>
            </li>
          ))}
        </ul>
        <p className="text-sm text-ivory/75 md:col-span-12">© {profile.name}</p>
      </div>
    </footer>
  );
}
