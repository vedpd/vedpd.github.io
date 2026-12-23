export const designs = ["briefing", "decision"] as const;
export type Design = (typeof designs)[number];

/**
 * Which design visitors see at "/".
 * "briefing" is direction A, "decision" is direction C.
 * Both stay viewable, unlisted, at /preview/briefing/ and /preview/decision/.
 */
export const homepage: Design = "decision";
