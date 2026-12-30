// One entry per site. Every statement comes from the named repository's source on 2026-12-30.
const gh = (r) => `https://github.com/The-Running-Dev/SubZeroDev.${r}`;

export const site = { name: "render", title: "Render", projects: "Render", group: "Developer Tools",
  card: "Not built yet.",
  headline: "Not Built Yet",
  intro: "The repository holds a Rust project skeleton. It prints a greeting. What Render will do is not written down there.",
  picture: (h) => h.flow(["Project skeleton", "Not built yet"], "Where it stands"),
  overview: () => "",
  docs: (h) => h.p("There is nothing to document yet. This page will be written when there is something to use.") };
