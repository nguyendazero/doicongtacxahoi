import { wishWallConfig, type Wish } from '../data/wishWall';

/** Chuẩn hoá tiêu đề cột để so khớp: bỏ khoảng trắng thừa, viết thường */
const normalize = (value: string) =>
  value.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();

/**
 * Tách CSV thành mảng 2 chiều. Xử lý dấu ngoặc kép, `""` (dấu " được escape),
 * dấu phẩy và xuống dòng nằm trong nội dung lời chúc.
 */
export function parseCsv(input: string): string[][] {
  const text = input.replace(/^\uFEFF/, '');
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];

    if (inQuotes) {
      if (char === '"') {
        if (text[index + 1] === '"') {
          field += '"';
          index += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === ',') {
      row.push(field);
      field = '';
    } else if (char === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (char !== '\r') {
      field += char;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  return rows.filter((cells) => cells.some((cell) => cell.trim() !== ''));
}

/** Tìm vị trí cột theo danh sách tên có thể có */
function findColumn(header: string[], aliases: readonly string[]): number {
  const wanted = new Set(aliases.map(normalize));
  return header.findIndex((cell) => wanted.has(normalize(cell)));
}

/** "Khóa 3", "khoá 3", "K3", "3" → 3; số vô lý → null */
function parseCohort(value: string): number | null {
  const text = normalize(value);
  if (!text) return null;
  const match = text.match(/kh[oó]a\s*(\d+)/) ?? text.match(/(\d+)/);
  const number = match ? Number(match[1]) : Number.NaN;
  return number >= 1 && number <= 60 ? number : null;
}

/** "12/7/2026 14:03:22" hoặc "2026-07-12T..." → "12/07/2026" */
function parseDate(value: string): string {
  const text = value.trim();
  const dmy = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})/);
  if (dmy) {
    return `${dmy[1].padStart(2, '0')}/${dmy[2].padStart(2, '0')}/${dmy[3]}`;
  }
  const iso = text.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    return `${iso[3]}/${iso[2]}/${iso[1]}`;
  }
  return '';
}

/** "Nguyễn Văn An" → "NA" */
function initialsOf(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (!words.length) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

/** Đọc CSV lời chúc → danh sách đã lọc theo cột duyệt, mới nhất trước */
export function parseWishes(csv: string): Wish[] {
  const rows = parseCsv(csv);
  if (rows.length < 2) return [];

  const header = rows[0];
  const columns = wishWallConfig.columns;
  const messageIndex = findColumn(header, columns.message);
  if (messageIndex < 0) return [];

  const nameIndex = findColumn(header, columns.name);
  const cohortIndex = findColumn(header, columns.cohort);
  const timeIndex = findColumn(header, columns.time);
  const approvedIndex = findColumn(header, columns.approved);
  const approvedValues = new Set(wishWallConfig.approvedValues.map(normalize));

  const wishes: Wish[] = [];

  rows.slice(1).forEach((cells, index) => {
    if (approvedIndex >= 0) {
      const approved = normalize(cells[approvedIndex] ?? '');
      if (!approvedValues.has(approved)) return;
    }

    const message = (cells[messageIndex] ?? '').trim().slice(0, 2000);
    if (!message) return;

    const name = (cells[nameIndex] ?? '').trim().slice(0, 80) || 'Một người bạn của Đội';

    wishes.push({
      id: `wish-${index}`,
      name,
      cohort: cohortIndex >= 0 ? parseCohort(cells[cohortIndex] ?? '') : null,
      message,
      date: timeIndex >= 0 ? parseDate(cells[timeIndex] ?? '') : '',
      initial: initialsOf(name),
    });
  });

  // Sheet thường ghi theo thứ tự thời gian → đảo để lời chúc mới lên đầu
  return wishes.reverse();
}
