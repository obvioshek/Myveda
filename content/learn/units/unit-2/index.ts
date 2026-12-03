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
    { key: "ob", label: "Foundations and the individual", blurb: "What the study of behaviour at work covers, and how personality, perception, values and motivation shape one person's conduct." },
    { key: "groups", label: "Groups and relationships", blurb: "How groups and teams form and work, how leaders lead, and how people deal with one another." },
    { key: "organisation", label: "Culture, diversity, stress and fairness", blurb: "The setting people work in: its culture and climate, a diverse workforce, the pressures that cause stress, and whether people are treated fairly." },
  ],
  textsUsed: data.textsUsed,
  chapters: data.chapters as ChapterSource[],
  glossary: glossary as TermSource[],
  lessons,
};

export default unit;
