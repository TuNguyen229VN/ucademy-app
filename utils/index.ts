import { Manrope } from "next/font/google";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const VARIANTS: Record<string, string> = {
  a: "aàáạảãâầấậẩẫăằắặẳẵ",
  e: "eèéẹẻẽêềếệểễ",
  i: "iìíịỉĩ",
  o: "oòóọỏõôồốộổỗơờớợởỡ",
  u: "uùúụủũưừứựửữ",
  y: "yỳýỵỷỹ",
  d: "dđ",
};

export const toSearchRegex = (search: string) =>
  search
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[đĐ]/g, "d")
    .toLowerCase()
    .trim()
    .split("")
    .map((char) => {
      const group = VARIANTS[char];
      // \u0300-\u036f: khớp cả title lưu dạng Unicode tổ hợp (NFD)
      if (group) return `[${group}${group.toUpperCase()}][\u0300-\u036f]*`;
      return char.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    })
    .join("");

// Tạo mã đơn hàng tự động theo định dạng: DH-123456
export const createOrderCode = () =>
  `DH-${new Date().getTime().toString().slice(-6)}`;

export { manrope };
