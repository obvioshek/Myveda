// Tables of three or more columns are hard to read on a phone: they run off
// the screen and must be scrolled sideways. Each such table is marked
// `stack`, and each body cell carries its column's heading as `data-label`,
// so on a narrow screen (learn.css) every row becomes a small card that names
// each value. Wider screens show the table as before. A table without a head
// row, or with merged cells, is left alone. Runs when the pages are built.

const plainText = (html: string) =>
  html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const attr = (s: string) => s.replace(/&(?!(amp|lt|gt|quot|#\d+);)/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function stackTables(html: string): string {
  return html.replace(/<table([^>]*)>([\s\S]*?)<\/table>/g, (whole, attrs: string, inner: string) => {
    if (/\b(col|row)span=/.test(inner)) return whole;
    const head = inner.match(/<thead[^>]*>([\s\S]*?)<\/thead>/);
    if (!head) return whole;
    const labels = [...head[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/g)].map(m => plainText(m[1]));
    if (labels.length < 3) return whole;
    const body = inner.replace(/<tbody([^>]*)>([\s\S]*?)<\/tbody>/g, (_b, battrs: string, rows: string) =>
      `<tbody${battrs}>${rows.replace(/<tr([^>]*)>([\s\S]*?)<\/tr>/g, (_r, rattrs: string, cells: string) => {
        let i = 0;
        return `<tr${rattrs}>${cells.replace(/<td(?=[\s>])([^>]*)>/g, (_c, cattrs: string) => {
          const label = labels[i++];
          return label && !/data-label=/.test(cattrs) ? `<td${cattrs} data-label="${attr(label)}">` : `<td${cattrs}>`;
        })}</tr>`;
      })}</tbody>`);
    const cls = /\bclass="/.test(attrs) ? attrs.replace(/\bclass="/, 'class="stack ') : `${attrs} class="stack"`;
    return `<table${cls}>${body}</table>`;
  });
}
