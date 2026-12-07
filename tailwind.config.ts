import type { Config } from "tailwindcss";

// ชุดสีตามตราศูนย์ CEAi: น้ำเงิน (CE) แดงเข้ม (Ai) และกรมท่า (ตัวอักษร) บนพื้นฟ้าอ่อน
// ใช้ชื่อสีเดิมของ Tailwind เพื่อให้ทุกหน้าเปลี่ยนตามโดยไม่ต้องแก้คลาสในคอมโพเนนต์
const ceaiBlue = {
  50: "#eef6fd",
  100: "#d9eafb",
  200: "#b6d6f7",
  300: "#86bbf0",
  400: "#4f9ae6",
  500: "#2a80da",
  600: "#1a73c8",
  700: "#155da3",
  800: "#134e86",
  900: "#133f6b",
  950: "#0c2847",
};
const ceaiRed = {
  50: "#fdf2f2",
  100: "#fbe2e2",
  200: "#f6c5c5",
  300: "#ee9b9b",
  400: "#e06666",
  500: "#c93a3a",
  600: "#a81e1e",
  700: "#8e1518",
  800: "#751316",
  900: "#5e1114",
  950: "#3a0709",
};
const ceaiNavy = {
  50: "#f1f5fb",
  100: "#dfe8f4",
  200: "#bfd0e8",
  300: "#93add5",
  400: "#6486bd",
  500: "#4369a5",
  600: "#32528a",
  700: "#284270",
  800: "#1f355c",
  900: "#1b2f5b",
  950: "#111d3a",
};

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        prompt: ["var(--font-prompt)"],
      },
      colors: {
        blue: ceaiBlue,
        violet: ceaiBlue, // ป้ายและหัวข้อเน้น ใช้น้ำเงินของตรา
        purple: ceaiRed, // ปุ่มแบบทดสอบ ใช้แดงของตรา
        rose: ceaiRed,
        indigo: ceaiNavy,
        gray: {
          // ตัวอักษรเข้มและพื้นโหมดมืดเป็นโทนกรมท่า
          800: "#1d3157",
          900: "#152849",
          950: "#0b1730",
        },
        sidebar: {
          DEFAULT: "#f4f8fd",
          dark: "#0f1d3a",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
