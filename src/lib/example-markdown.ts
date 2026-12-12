/** Escape text, then render the small markdown subset used by example outputs. */
function inline(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
}

function splitRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((cell) => cell.trim());
}

function isSeparator(cells: string[]): boolean {
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function renderTable(rows: string[][]): string {
  if (rows.length === 0) return '';
  let body = rows;
  let head: string[] | null = null;
  if (rows.length >= 2 && isSeparator(rows[1])) {
    head = rows[0];
    body = rows.slice(2);
  }
  const headHtml = head
    ? `<thead><tr>${head.map((cell) => `<th scope="col">${inline(cell)}</th>`).join('')}</tr></thead>`
    : '';
  const bodyHtml = `<tbody>${body
    .map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`)
    .join('')}</tbody>`;
  return `<div class="viral-table-wrap"><table>${headHtml}${bodyHtml}</table></div>`;
}

/**
 * Renders example-output markdown to HTML: paragraphs, **bold**, lists, and GFM tables.
 * Input is escaped. Links are not created.
 */
export function renderExampleMarkdown(source: string): string {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const parts: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('|')) {
      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      parts.push(renderTable(rows));
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      while (i < lines.length) {
        const match = /^[-*]\s+(.*)$/.exec(lines[i].trim());
        if (!match) break;
        items.push(inline(match[1]));
        i += 1;
      }
      parts.push(`<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`);
      continue;
    }

    const numbered = /^(\d+)\.\s+/.exec(trimmed);
    if (numbered) {
      const items: { n: number; html: string }[] = [];
      while (i < lines.length) {
        const match = /^(\d+)\.\s+(.*)$/.exec(lines[i].trim());
        if (!match) break;
        items.push({ n: Number(match[1]), html: inline(match[2]) });
        i += 1;
      }
      const start = items[0]?.n ?? 1;
      const startAttr = start === 1 ? '' : ` start="${start}"`;
      parts.push(`<ol${startAttr}>${items.map((item) => `<li>${item.html}</li>`).join('')}</ol>`);
      continue;
    }

    parts.push(`<p>${inline(trimmed)}</p>`);
    i += 1;
  }

  return parts.join('\n');
}
