import type { ChapterSource, TermSource, UnitSource } from "@/content/learn/types";
import data from "./chapters.json";
import glossary from "./glossary.json";
import lessons from "./lessons";

// Unit 3: Human Resource Management. The chapter text is in chapters.json, the
// glossary in glossary.json and the guided lessons in lessons/.
const unit: UnitSource = {
  id: "unit-3",
  n: 3,
  title: "Human Resource Management",
  short: "Human Resource Management",
  blurb: "Hiring, training, pay, performance, careers and change, then industrial relations and HR across borders.",
  groups: [
    { key: "hrm", label: "Human resource management", blurb: "How organisations plan for, find, develop, reward and keep their people." },
    { key: "perf", label: "Performance, careers and change", blurb: "How organisations measure performance, grow people's careers and talent, keep them engaged, and change." },
    { key: "rel", label: "Employee relations and global HR", blurb: "How employers, unions and the law shape work, and how HR crosses borders and looks after the planet." },
  ],
  textsUsed: data.textsUsed,
  chapters: data.chapters as ChapterSource[],
  glossary: glossary as TermSource[],
  lessons,
};

export default unit;
