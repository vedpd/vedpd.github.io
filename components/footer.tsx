import { Copy } from "@/components/copy";
import { contact, profile } from "@/content/profile";

export function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-24">
        <h2 className="title-lg">Get in touch</h2>
        <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-3">
          {contact.map((route, i) => (
            <li key={i} className="border-t border-line-strong pt-5">
              <h3 className="title-sm"><Copy>{route.title}</Copy></h3>
              <p className="mt-2 text-quiet"><Copy>{route.body}</Copy></p>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <a href={profile.linkedIn} className="button-primary">Message me on LinkedIn</a>
          {profile.links.map(({ label, href }) => (
            <a key={label} href={href} className="link py-2.5">{label}</a>
          ))}
        </div>
        <p className="mt-12 text-sm text-quiet">© {profile.name}</p>
      </div>
    </footer>
  );
}
