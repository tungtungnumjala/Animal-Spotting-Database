export type QueryLog = { query: string; params: string; duration: number };

const C = {
  reset: '\x1b[0m', dim: '\x1b[2m', bold: '\x1b[1m',
  green: '\x1b[32m', blue: '\x1b[34m', yellow: '\x1b[33m',
  red: '\x1b[31m', gray: '\x1b[90m', cyan: '\x1b[36m', magenta: '\x1b[35m',
};

const OP_COLOR: Record<string, string> = {
  SELECT: C.green, INSERT: C.blue, UPDATE: C.yellow, DELETE: C.red,
};

const formatSql = (query: string, paramsJson: string) => {
  let params: unknown[] = [];
  try {
    params = JSON.parse(paramsJson);
  } catch {}

  const sql = query
    .replace(/`/g, '')
    .replace(/\b\w+\./g, '')
    .replace(/\s+(FROM|WHERE|ORDER BY|LIMIT|OFFSET|VALUES|SET)\s/gi, '\n$1 ');

  let i = 0;
  return sql.replace(/\?/g, () => {
    const v = params[i++];
    if (typeof v === 'string') return `'${v.length > 60 ? v.slice(0, 60) + '…' : v}'`;
    return String(v);
  });
};

const tableOf = (q: string) =>
  /\b(?:FROM|INTO|UPDATE)\s+`?(?:\w+`?\.`?)?(\w+)/i.exec(q)?.[1] ?? '-';

export const printGroup = (
  head: { method: string; url: string; id: string; status: number; totalMs: number; start: Date },
  queries: QueryLog[],
) => {
  const time = head.start.toLocaleTimeString('th-TH', { hour12: false });
  const dbMs = queries.reduce((s, q) => s + q.duration, 0);

  const lines: string[] = [];
  lines.push(
    `${C.dim}${time}${C.reset} ${C.cyan}${C.bold}${head.method} ${head.url}${C.reset} ${C.dim}#${head.id}${C.reset}` +
    ` → ${head.status < 400 ? C.green : C.red}${head.status}${C.reset}` +
    ` ${C.dim}| รวม ${head.totalMs}ms | DB ${queries.length} queries (${dbMs.toFixed(1)}ms)${C.reset}`,
  );

  queries.forEach((q, idx) => {
    const last = idx === queries.length - 1;
    const branch = last ? '└─' : '├─';
    const pad = last ? '     ' : '│    ';

    const op = (/^\s*(\w+)/.exec(q.query)?.[1] ?? '').toUpperCase();
    const color = OP_COLOR[op] ?? C.gray;
    const slow = q.duration > 50 ? C.red : C.dim;

    lines.push(
      `${branch} ${idx + 1}. ${color}${C.bold}${op} ${C.magenta}${tableOf(q.query)}${C.reset} ${slow}${q.duration.toFixed(1)}ms${C.reset}`,
    );
    for (const l of formatSql(q.query, q.params).split('\n')) {
      lines.push(`${pad}${color}${l}${C.reset}`);
    }
  });

  console.log(lines.join('\n') + '\n');
};