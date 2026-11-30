import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = { title: "Учебный Next.js", description: "Маршрутизация и компоненты Next.js" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body><nav><Link href="/">Главная</Link><Link href="/about">О проекте</Link><Link href="/blog">Блог</Link><Link href="/products">Товары</Link><Link href="/courses">Курсы</Link><Link href="/landing">Лендинг</Link></nav>{children}</body></html>; }
