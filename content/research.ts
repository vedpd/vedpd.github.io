import { needed, type Text } from "./draft";

export type Paper = { date: Text; title: Text; summary: Text; href?: string };

export const research: Paper[] = [
  {
    date: needed("Date"),
    title: needed("Your lead paper or preprint, with a link"),
    summary: needed("One sentence a non-specialist would follow"),
  },
  {
    date: needed("Date"),
    title: needed("A second paper, talk or article"),
    summary: needed("One sentence a non-specialist would follow"),
  },
];
