"use client";

import React, { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { Inbound } from "@/types/models";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function InboundList() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: inbounds, error, isLoading } = useSWR<Inbound[]>("/api/inbounds", fetcher);

  const filteredInbounds = (inbounds || []).filter(
    (i) => i.id.toLowerCase().includes(searchTerm.toLowerCase()) || i.supplier.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (error) return <div className="text-error p-8">Tải dữ liệu nhập kho thất bại.</div>;


  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">
            Quản Lý Nhập Kho
          </h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            Quản lý các lô hàng đến (ASN), tiếp nhận hàng và kiểm tra chất lượng.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:shadow-lg transition-all font-label-md text-label-md font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Thêm ASN Mới
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="bento-card glass-effect rounded-2xl overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center bg-surface/50">
          <div className="relative w-96">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input
              className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/50 rounded-xl w-full font-label-md text-label-md focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              placeholder="Tìm kiếm mã ASN hoặc Nhà cung cấp..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-outline-variant/30 text-secondary font-label-md text-sm uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Mã ASN</th>
                <th className="p-4 font-medium">Ngày Dự Kiến</th>
                <th className="p-4 font-medium">Nhà Cung Cấp</th>
                <th className="p-4 font-medium text-right">Tổng Món</th>
                <th className="p-4 font-medium">Cửa Nhận (Dock)</th>
                <th className="p-4 font-medium text-center">Trạng Thái</th>
                <th className="p-4 pr-6 font-medium text-right">Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {filteredInbounds.map((inbound) => (
                <tr
                  key={inbound.id}
                  className="border-b border-outline-variant/20 hover:bg-surface-container-lowest/50 transition-colors group"
                >
                  <td className="p-4 pl-6 font-bold font-mono text-on-surface">{inbound.id}</td>
                  <td className="p-4 text-on-surface-variant text-sm">{inbound.date}</td>
                  <td className="p-4 text-on-surface-variant text-sm">{inbound.supplier}</td>
                  <td className="p-4 text-on-surface text-right font-bold">{inbound.items}</td>
                  <td className="p-4 text-on-surface-variant text-sm">{inbound.dock}</td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        inbound.status === "Completed"
                          ? "bg-success/10 text-success"
                          : inbound.status === "Receiving"
                          ? "bg-primary/10 text-primary"
                          : "bg-warning/10 text-warning"
                      }`}
                    >
                      {inbound.status === "Completed" ? "Hoàn Thành" : inbound.status === "Receiving" ? "Đang Nhận" : "Chờ Xử Lý"}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-primary/10 transition-colors">
                      <span className="material-symbols-outlined text-sm">qr_code_scanner</span>
                    </button>
                    <button className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-primary/10 transition-colors">
                      <span className="material-symbols-outlined text-sm">fact_check</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
