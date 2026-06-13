"use client";

import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import Image from "next/image";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname();
  const { data: session } = useSession();

  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <div className="font-body-md text-body-md overflow-hidden bg-background min-h-screen flex w-full">
      {/* Sidebar Navigation */}
      <nav className="fixed inset-y-0 left-0 flex flex-col h-full z-40 bg-surface shadow-sm docked w-64">
        <div className="px-8 py-10">
          <Link href="/" className="flex justify-center w-full px-4">
            <div className="relative w-full h-14 overflow-hidden rounded-xl">
              <Image src="/images/logo.png" alt="Furnilog Logo" fill className="object-contain" />
            </div>
          </Link>
        </div>
        <div className="flex-1 px-4 space-y-2">
          {/* Navigation Items Mapping */}
          <Link href="/" className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-secondary hover:bg-surface-container transition-colors duration-200">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-label-md text-label-md">Tổng Quan</span>
          </Link>
          <Link href="/inventory" className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-secondary hover:bg-surface-container transition-colors duration-200">
            <span className="material-symbols-outlined">inventory_2</span>
            <span className="font-label-md text-label-md">Sản Phẩm</span>
          </Link>
          <Link href="/inbound" className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-secondary hover:bg-surface-container transition-colors duration-200">
            <span className="material-symbols-outlined">input</span>
            <span className="font-label-md text-label-md">Nhập Kho</span>
          </Link>
          <Link href="/outbound" className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-secondary hover:bg-surface-container transition-colors duration-200">
            <span className="material-symbols-outlined">local_shipping</span>
            <span className="font-label-md text-label-md">Xuất Kho</span>
          </Link>
          <Link href="/storage" className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-secondary hover:bg-surface-container transition-colors duration-200">
            <span className="material-symbols-outlined">shelves</span>
            <span className="font-label-md text-label-md">Lưu Trữ</span>
          </Link>
          <Link href="/projects" className="flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 text-secondary hover:bg-surface-container transition-colors duration-200">
            <span className="material-symbols-outlined">assignment</span>
            <span className="font-label-md text-label-md">Dự Án</span>
          </Link>
        </div>
        {/* FAB (Contextual for Dashboard) */}
        <div className="px-6 mb-8">
          <button className="w-full flex items-center justify-center gap-2 bg-primary text-on-primary py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 active:translate-y-0">
            <span className="material-symbols-outlined">add</span>
            <span className="font-label-md text-label-md font-bold">Tạo Đơn Hàng</span>
          </button>
        </div>
        <div className="px-4 py-8 border-t border-outline-variant/30">
          <a className="flex items-center gap-4 px-4 py-3 rounded-xl text-secondary hover:bg-surface-container" href="#">
            <span className="material-symbols-outlined">settings</span>
            <span className="font-label-md text-label-md">Cài Đặt</span>
          </a>
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-error hover:bg-error-container/10 transition-colors"
          >
            <span className="material-symbols-outlined">logout</span>
            <span className="font-label-md text-label-md">Đăng Xuất</span>
          </button>
        </div>
      </nav>

      {/* Top App Bar */}
      <header className="fixed top-0 right-0 left-64 flex justify-between items-center px-8 h-16 z-30 bg-surface/80 backdrop-blur-md shadow-sm docked w-[calc(100%-16rem)]">
        <div className="flex items-center gap-8">
          <h2 className="font-headline-md text-2xl font-bold text-oak-dark">Furnilog WMS</h2>
          <div className="relative hidden lg:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
            <input className="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full w-80 font-label-md text-label-md focus:ring-2 focus:ring-primary/50 transition-all outline-none" placeholder="Tìm kiếm sản phẩm, đơn hàng..." type="text" />
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-4">
            <a className="font-label-md text-label-md text-primary font-bold border-b-2 border-primary hover:text-primary transition-colors" href="#">Kho Tổng</a>
            <a className="font-label-md text-label-md text-on-surface-variant hover:text-primary transition-colors" href="#">Showroom 1</a>
          </div>
          <div className="flex gap-2">
            <ThemeToggle />
            <button className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-brass-accent rounded-full border-2 border-surface"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant transition-colors">
              <span className="material-symbols-outlined">help_outline</span>
            </button>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-end hidden md:flex">
              <span className="font-label-md font-bold text-sm text-on-surface">{session?.user?.name || "Quản lý"}</span>
              <span className="text-xs text-secondary">Trưởng Kho</span>
            </div>
            <div className="h-10 w-10 rounded-full overflow-hidden border-2 border-primary/20 bg-primary/10 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined">person</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="ml-64 pt-24 px-8 pb-12 h-screen w-full overflow-y-auto bg-linen-bg custom-scrollbar">
        {children}
      </main>
    </div>
  );
}
