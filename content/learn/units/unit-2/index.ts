import type { ChapterSource, TermSource, UnitSource } from "@/content/learn/types";
import data from "./chapters.json";
import glossary from "./glossary.json";
import lessons from "./lessons";

// Unit 2: Organisational Behaviour. The chapter text is in chapters.json, the
// glossary in glossary.json and the guided lessons in lessons/. Human resource
// management, once part of this unit, is Unit 3.
const unit: UnitSource = {
  id: "unit-2",
  n: 2,
  title: "Organisational Behaviour",
  short: "Organisational Behaviour",
  blurb: "How people think, feel and act at work: personality and motivation, groups and leadership, culture, diversity, stress and fairness.",
  groups: [
    { key: "ob", label: "Organisational behaviour", blurb: "How people think, feel and act at work: alone, in groups and across cultures." },
  ],
  textsUsed: data.textsUsed,
  chapters: data.chapters as ChapterSource[],
  glossary: glossary as TermSource[],
  lessons,
};

export default unit;
