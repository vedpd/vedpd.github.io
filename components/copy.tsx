import type { Text } from "@/content/draft";

/** Renders content, visibly marking anything not ready to publish. */
export function Copy({ children }: { children: Text }) {
  if (typeof children === "string") return children;
  return (
    <span className={children.kind === "needed" ? "draft-needed" : "draft-proposed"}>
      {children.text}
    </span>
  );
}
