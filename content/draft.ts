/**
 * Copy that is not ready to publish.
 *
 * needed("...")   a fact only Ved can supply; shown as a marked gap
 * proposed("...") suggested wording Ved has not approved; shown underlined
 *
 * `npm run check:content` fails while either is used, which blocks deployment.
 */
export type Draft = { kind: "needed" | "proposed"; text: string };
export type Text = string | Draft;

export const needed = (text: string): Draft => ({ kind: "needed", text });
export const proposed = (text: string): Draft => ({ kind: "proposed", text });

export const plain = (value: Text) =>
  typeof value === "string" ? value : value.text;

export function countDrafts(value: unknown): number {
  if (value === null || typeof value !== "object") return 0;
  if ("kind" in value && "text" in value) return 1;
  return Object.values(value).reduce<number>((n, v) => n + countDrafts(v), 0);
}
