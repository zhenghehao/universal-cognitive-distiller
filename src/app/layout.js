import "./globals.css";

export const metadata = {
  title: "Nuwa Web | 女娲技能提炼",
  description: "一键提取任何人的认知模型与决策框架，生成专属 AI Skill。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
