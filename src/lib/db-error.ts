/**
 * Doi loi ghi DB (Prisma / MySQL) thanh cau tieng Viet de hien cho nguoi quan tri,
 * thay vi cau chung chung "khong thanh cong" ma khong biet sai o dau.
 */

const FIELD_LABELS: Record<string, string> = {
  name: "Tiêu đề",
  description: "Mô tả ngắn",
  content: "Nội dung",
  meta_title: "Tiêu đề SEO",
  meta_keyword: "Từ khóa SEO",
  meta_description: "Mô tả SEO",
  canonical: "Đường dẫn",
  code: "Mã sản phẩm",
  price: "Giá bán",
  combo_price: "Giá combo",
  stock: "Tồn kho",
  image: "Ảnh đại diện",
  album: "Album ảnh",
  made_in: "Xuất xứ",
  iframe: "Video",
  specification: "Thông số",
};

const label = (column: string) => FIELD_LABELS[column] ?? column;

/** Lay thong bao goc cua MySQL (Prisma boc trong meta.message voi P2010, con lai nam trong message). */
function rawMessage(e: unknown): string {
  if (e && typeof e === "object") {
    const meta = (e as { meta?: { message?: unknown } }).meta;
    if (meta && typeof meta.message === "string") return meta.message;
    const msg = (e as { message?: unknown }).message;
    if (typeof msg === "string") return msg;
  }
  return String(e ?? "");
}

export function describeDbError(e: unknown): string {
  const code = e && typeof e === "object" ? String((e as { code?: unknown }).code ?? "") : "";
  const msg = rawMessage(e);

  let m = msg.match(/Data too long for column '([^']+)'/i) ?? msg.match(/too long for the column's type\. Column: (\w+)/i);
  if (!m && code === "P2000") {
    const column = (e as { meta?: { column_name?: unknown } }).meta?.column_name;
    if (typeof column === "string") m = ["", column] as unknown as RegExpMatchArray;
  }
  if (m) return `Ô "${label(m[1])}" dài quá giới hạn cho phép, hãy rút ngắn lại.`;

  m = msg.match(/Out of range value for column '([^']+)'/i);
  if (m) return `Giá trị ô "${label(m[1])}" quá lớn.`;

  m = msg.match(/Incorrect [a-z]+ value: .* for column '([^']+)'/i);
  if (m) return `Giá trị ô "${label(m[1])}" không hợp lệ.`;

  if (code === "P2002" || /Duplicate entry/i.test(msg)) return "Dữ liệu bị trùng với một bản ghi đã có (ví dụ đường dẫn hoặc mã).";

  if (code === "P2028" || /Transaction already closed|transaction.*timeout/i.test(msg)) return "Máy chủ xử lý quá lâu, hãy bấm lưu lại.";

  const firstLine = msg.split("\n").map((s) => s.trim()).filter(Boolean).pop() ?? "";
  return firstLine ? `Lỗi máy chủ: ${firstLine.slice(0, 200)}` : "Lỗi máy chủ không xác định.";
}
