"use client";

import React, { useState } from "react";
import useSWR from "swr";
import { OutboundWave } from "@/types/models";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function PickingList() {
  const [activeTab, setActiveTab] = useState("All");

  const { data: waves, error, isLoading } = useSWR<OutboundWave[]>("/api/outbounds/waves", fetcher);

  if (error) return <div className="text-error p-8">Tải dữ liệu xuất kho thất bại.</div>;

  const filteredWaves = (waves || []).filter((w) => {
    if (activeTab === "All") return true;
    return w.status === activeTab;
  });


  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">
            Xuất Kho & Lấy Hàng
          </h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            Quản lý các đợt lấy hàng (wave picking), điều phối và logistics xuất kho.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl bg-oak-dark text-on-oak-dark hover:shadow-lg transition-all font-label-md text-label-md font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">local_shipping</span>
            Điều Phối Xe
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Col: Wave List */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <div className="flex gap-2 mb-2 bg-surface-container-low p-1 rounded-xl">
            {[{id: "All", label: "Tất cả"}, {id: "Pending", label: "Chờ Xử Lý"}, {id: "Picking", label: "Đang Lấy"}, {id: "Packed", label: "Đã Đóng Gói"}].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${
                  activeTab === tab.id
                    ? "bg-surface shadow-sm text-primary"
                    : "text-secondary hover:text-on-surface"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredWaves.map((wave) => (
            <div
              key={wave.id}
              className={`bento-card glass-effect rounded-2xl p-6 cursor-pointer border-2 transition-all ${
                wave.status === "Picking" ? "border-primary" : "border-transparent hover:border-outline-variant"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <span className="font-bold font-mono text-sm text-secondary">{wave.id}</span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    wave.status === "Packed"
                      ? "bg-success/10 text-success"
                      : wave.status === "Picking"
                      ? "bg-primary/10 text-primary"
                      : "bg-surface-container-high text-secondary"
                  }`}
                >
                  {wave.status === "Packed" ? "Đã Đóng Gói" : wave.status === "Picking" ? "Đang Lấy" : "Chờ Xử Lý"}
                </span>
              </div>
              <h5 className="font-headline-md font-bold text-lg mb-4 text-on-surface line-clamp-1">
                {wave.project}
              </h5>
              
              <div className="space-y-4">
                <div className="flex justify-between text-sm text-secondary">
                  <span className="flex items-center gap-1"><span className="material-symbols-outlined text-sm">inventory_2</span> {wave.items} món</span>
                  <span className="flex items-center gap-1 text-error font-bold"><span className="material-symbols-outlined text-sm">schedule</span> {wave.dueDate}</span>
                </div>
                
                {wave.status === "Picking" && (
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-1 text-primary">
                      <span>Tiến độ</span>
                      <span>{wave.progress}%</span>
                    </div>
                    <div className="w-full bg-surface-container-high rounded-full h-2 overflow-hidden">
                      <div className="bg-primary h-full rounded-full transition-all" style={{ width: `${wave.progress}%` }}></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Right Col: Active Picking Details */}
        <div className="col-span-12 lg:col-span-8 bento-card glass-effect rounded-2xl p-8 flex flex-col h-[600px]">
          <div className="flex justify-between items-center mb-6 pb-6 border-b border-outline-variant/30">
            <div>
              <h4 className="font-headline-md text-2xl font-bold text-oak-dark mb-1">
                Danh sách lấy: WAVE-001
              </h4>
              <p className="text-sm text-secondary font-bold">Dự Án Vinhome Sala - Căn 801</p>
            </div>
            <button className="px-6 py-2.5 rounded-xl border-2 border-primary text-primary hover:bg-primary/10 transition-all font-label-md text-sm font-bold flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">qr_code_scanner</span>
              Quét Mã Khu Vực
            </button>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-4">
            {[
              { sku: "SF-SCANDI-NI-XANH", name: "Sofa Scandi Nỉ Xanh", bin: "Z-A / A-01 / R-3", picked: true },
              { sku: "BA-OAK-NATURAL", name: "Bàn Ăn Gỗ Sồi", bin: "Z-A / A-02 / R-1", picked: true },
              { sku: "GA-LEATHER-BROWN", name: "Ghế Ăn Da Nâu (4x)", bin: "Z-B / B-01 / R-4", picked: false },
              { sku: "DE-PENDANT-BRASS", name: "Đèn thả đồng thau", bin: "Z-C / C-01 / R-2", picked: false },
              { sku: "RU-PERSIAN-200", name: "Thảm Ba Tư 200x300", bin: "Z-C / C-02 / R-1", picked: false },
            ].map((item, i) => (
              <div
                key={i}
                className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
                  item.picked
                    ? "bg-success/5 border-success/20 opacity-70"
                    : "bg-surface-container-lowest border-outline-variant/30 hover:border-primary/50"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${item.picked ? "bg-success/10 text-success" : "bg-surface-container text-secondary"}`}>
                    <span className="material-symbols-outlined">
                      {item.picked ? "check_circle" : "inventory_2"}
                    </span>
                  </div>
                  <div>
                    <h6 className={`font-bold ${item.picked ? "line-through text-secondary" : "text-on-surface"}`}>
                      {item.name}
                    </h6>
                    <div className="flex gap-4 mt-1">
                      <span className="text-xs text-secondary font-mono">{item.sku}</span>
                      <span className="text-xs font-bold text-primary flex items-center gap-1">
                        <span className="material-symbols-outlined text-[12px]">location_on</span>
                        {item.bin}
                      </span>
                    </div>
                  </div>
                </div>
                {!item.picked && (
                  <button className="p-2 rounded-lg text-primary hover:bg-primary/10 transition-colors">
                    <span className="material-symbols-outlined">check</span>
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-outline-variant/30 flex justify-between items-center">
            <div className="text-sm">
              <span className="text-secondary">Tiến độ: </span>
              <span className="font-bold text-on-surface">2 / 5 món đã lấy</span>
            </div>
            <button className="px-8 py-3 rounded-xl bg-primary text-on-primary hover:shadow-lg transition-all font-label-md font-bold disabled:opacity-50 disabled:cursor-not-allowed">
              Hoàn Thành Đợt Lấy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
