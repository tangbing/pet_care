import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛茸茸宠物洗护店",
  description: "社区宠物洗护店，提供猫狗洗护、造型修剪、皮毛护理和到店预约服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
