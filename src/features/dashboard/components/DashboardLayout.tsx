"use client";

import Image from "next/image";

export function DashboardLayout() {
  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">Tổng Quan Kho Hàng</h3>
          <p className="font-body-md text-body-md text-secondary mt-1">Theo dõi trực tiếp và tổng quan logistics cho Kho Tổng.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-all font-label-md text-label-md">
            Tải Báo Cáo
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-oak-dark text-on-oak-dark hover:shadow-lg transition-all font-label-md text-label-md">
            Góc Nhìn Toàn Cầu
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* Row 1: Stat Cards */}
        <div className="col-span-12 md:col-span-3 bento-card glass-effect rounded-2xl p-6 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-primary/10 text-primary rounded-lg material-symbols-outlined">warehouse</span>
            <span className="text-success text-xs font-bold text-primary">+2.4%</span>
          </div>
          <div>
            <p className="text-secondary font-label-md text-sm uppercase tracking-wider mb-1">Tổng Tồn Kho</p>
            <h4 className="font-headline-md text-2xl font-bold text-oak-dark">12,480 sp</h4>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bento-card glass-effect rounded-2xl p-6 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-tertiary/10 text-tertiary rounded-lg material-symbols-outlined">fact_check</span>
            <span className="text-secondary text-xs font-bold">Ổn định</span>
          </div>
          <div>
            <p className="text-secondary font-label-md text-sm uppercase tracking-wider mb-1">Chờ Kiểm Tra (QC)</p>
            <h4 className="font-headline-md text-2xl font-bold text-oak-dark">156 món</h4>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bento-card glass-effect rounded-2xl p-6 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-secondary/10 text-secondary rounded-lg material-symbols-outlined">local_shipping</span>
            <span className="text-primary text-xs font-bold">+12 hôm nay</span>
          </div>
          <div>
            <p className="text-secondary font-label-md text-sm uppercase tracking-wider mb-1">Vận Chuyển Xuất Kho</p>
            <h4 className="font-headline-md text-2xl font-bold text-oak-dark">42 xe</h4>
          </div>
        </div>

        <div className="col-span-12 md:col-span-3 bento-card bg-error-container/30 border border-error/10 rounded-2xl p-6 flex flex-col justify-between h-40">
          <div className="flex justify-between items-start">
            <span className="p-2.5 bg-error/10 text-error rounded-lg material-symbols-outlined">warning</span>
            <span className="text-error text-xs font-bold">Nguy Cấp</span>
          </div>
          <div>
            <p className="text-error/80 font-label-md text-sm uppercase tracking-wider mb-1">Cảnh Báo Hết Hàng</p>
            <h4 className="font-headline-md text-2xl font-bold text-error">8 SKUs</h4>
          </div>
        </div>

        {/* Row 2: Main Chart */}
        <div className="col-span-12 lg:col-span-8 bento-card glass-effect rounded-2xl p-8 h-[450px] relative overflow-hidden">
          <div className="flex justify-between items-start mb-12">
            <div>
              <h4 className="font-headline-md text-2xl font-bold text-oak-dark">Phân Tích Lưu Lượng</h4>
              <p className="font-label-md text-sm text-secondary">Lưu lượng Nhập Kho so với Xuất Kho hàng tuần</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                <span className="font-label-md text-sm text-secondary">Nhập Kho</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-brass-accent"></span>
                <span className="font-label-md text-sm text-secondary">Xuất Kho</span>
              </div>
            </div>
          </div>

          {/* Simplified Bar Chart Visual */}
          <div className="flex items-end justify-between h-64 gap-4 px-2">
            {[
              { day: 'Mon', in: '60%', out: '45%' },
              { day: 'Tue', in: '75%', out: '65%' },
              { day: 'Wed', in: '40%', out: '85%' },
              { day: 'Thu', in: '95%', out: '70%', highlight: true },
              { day: 'Fri', in: '70%', out: '55%' },
              { day: 'Sat', in: '30%', out: '40%' },
              { day: 'Sun', in: '25%', out: '35%' }
            ].map((item, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full">
                <div className="w-full flex items-end justify-center gap-1 h-full">
                  <div className={`w-4 ${item.highlight ? 'bg-primary' : 'bg-primary/40'} rounded-t-sm`} style={{ height: item.in }}></div>
                  <div className={`w-4 ${item.highlight ? 'bg-brass-accent' : 'bg-brass-accent/40'} rounded-t-sm`} style={{ height: item.out }}></div>
                </div>
                <span className={`font-label-md text-sm ${item.highlight ? 'font-bold text-primary' : 'text-secondary'}`}>{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Recent Activity (Tall Side Block) */}
        <div className="col-span-12 lg:col-span-4 bento-card glass-effect rounded-2xl p-8 h-[450px] flex flex-col">
          <h4 className="font-headline-md text-2xl font-bold text-oak-dark mb-6">Truy Cập Nhanh</h4>
          <p className="font-label-md text-sm text-secondary mb-4">Hành động cần thiết</p>
          <div className="flex flex-col gap-3">
            <button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface hover:bg-surface-container border border-outline-variant/30 transition-all group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">add_box</span>
                <span className="font-label-md text-oak-dark font-bold">Thêm Đơn Nhập Kho</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface hover:bg-surface-container border border-outline-variant/30 transition-all group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-brass-accent">forklift</span>
                <span className="font-label-md text-oak-dark font-bold">Điều Phối Xe Nâng</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
            <button className="w-full flex items-center justify-between p-4 rounded-xl bg-surface hover:bg-surface-container border border-outline-variant/30 transition-all group">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-error">assignment_late</span>
                <span className="font-label-md text-oak-dark font-bold">Kiểm Tra Bất Thường</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>
          <button className="w-full mt-auto py-3 border-t border-outline-variant/30 text-primary font-bold font-label-md text-sm hover:text-primary-container transition-colors">
            Xem Tất Cả Lịch Sử
          </button>
        </div>

        {/* Row 3: Space Optimization */}
        <div className="col-span-12 bento-card glass-effect rounded-2xl p-8 h-64 flex items-center justify-between">
          <div className="max-w-md">
            <h4 className="font-headline-md text-2xl font-bold text-oak-dark mb-2">Tối Ưu Không Gian</h4>
            <p className="text-secondary font-body-md text-base">Kho Tổng hiện đang đạt 82% sức chứa. Đề xuất chuyển các lô hàng sắp tới sang Khu Vực C để cải thiện luồng thông lượng.</p>
            <div className="mt-6 w-full bg-surface-container-high rounded-full h-3 overflow-hidden">
              <div className="bg-primary h-full rounded-full transition-all duration-1000 ease-out" style={{ width: '82%' }}></div>
            </div>
          </div>
          <div className="hidden md:flex">
            <div className="w-32 h-32 rounded-full border-[10px] border-primary flex items-center justify-center relative">
              <span className="font-display text-3xl font-bold text-primary">82%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
