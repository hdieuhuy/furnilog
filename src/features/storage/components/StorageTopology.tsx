"use client";

import React, { useState, useEffect } from "react";
import useSWR from "swr";
import { StorageZone } from "@/types/models";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function StorageTopology() {
  const { data: zones, error, isLoading } = useSWR<StorageZone[]>("/api/storage/zones", fetcher);
  const [activeZone, setActiveZone] = useState<string>("");

  useEffect(() => {
    if (zones && zones.length > 0 && !activeZone) {
      setActiveZone(zones[0].id);
    }
  }, [zones, activeZone]);

  if (error) return <div className="text-error p-8">Tải dữ liệu khu vực lưu trữ thất bại.</div>;


  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">
            Khu Vực Lưu Trữ
          </h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            Trực quan hóa bản đồ kho, dãy kệ (aisle) và các vị trí chứa hàng.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-all font-label-md text-label-md flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">print</span>
            In Nhãn Mác
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:shadow-lg transition-all font-label-md text-label-md font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add_location_alt</span>
            Thêm Khu Vực
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Zone List */}
        <div className="col-span-1 flex flex-col gap-4">
          <h4 className="font-headline-md text-xl font-bold text-on-surface mb-2">Các Khu Vực Kho</h4>
          {(zones || []).map((zone) => (
            <button
              key={zone.id}
              onClick={() => setActiveZone(zone.id)}
              className={`text-left p-6 rounded-2xl transition-all ${
                activeZone === zone.id
                  ? "bg-primary text-on-primary shadow-lg scale-[1.02]"
                  : "bento-card glass-effect hover:bg-surface-container"
              }`}
            >
              <div className="flex justify-between items-center mb-4">
                <span className="material-symbols-outlined text-2xl opacity-80">warehouse</span>
                <span className={`font-bold text-sm ${activeZone === zone.id ? "text-primary-container" : "text-primary"}`}>
                  {zone.id}
                </span>
              </div>
              <h5 className="font-headline-md font-bold text-lg mb-1">{zone.name}</h5>
              <div className="flex items-center gap-2 mt-4">
                <div className="flex-1 h-2 rounded-full overflow-hidden bg-black/10">
                  <div
                    className="h-full bg-current opacity-80"
                    style={{ width: zone.capacity }}
                  ></div>
                </div>
                <span className="text-sm font-bold opacity-80">{zone.capacity}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Zone Detail (Aisles) */}
        <div className="col-span-1 lg:col-span-2 bento-card glass-effect rounded-2xl p-8 flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h4 className="font-headline-md text-2xl font-bold text-oak-dark">
              Bản Đồ Dãy Kệ
            </h4>
            <span className="px-4 py-1.5 bg-surface-container rounded-full text-sm font-bold text-secondary">
              Đang chọn: {activeZone}
            </span>
          </div>

          <div className="flex-1 space-y-6">
            {(zones || [])
              .find((z) => z.id === activeZone)
              ?.aisles.map((aisle) => (
                <div key={aisle.id} className="p-6 bg-surface-container-lowest rounded-xl border border-outline-variant/30">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-sm">view_timeline</span>
                      </div>
                      <div>
                        <h6 className="font-bold text-on-surface">{aisle.name}</h6>
                        <p className="text-xs text-secondary">{aisle.type}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 rounded-lg border border-outline-variant text-sm font-bold text-secondary hover:text-primary hover:border-primary transition-colors">
                      Xem Kệ Chi Tiết
                    </button>
                  </div>
                  <div className="flex gap-1 h-12 mt-4 relative group">
                    {/* Mock rack blocks */}
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((rack) => {
                      const isFull = Math.random() > 0.3;
                      return (
                        <div
                          key={rack}
                          className={`flex-1 rounded-sm border border-outline-variant/50 transition-colors ${
                            isFull ? "bg-primary/80" : "bg-surface-container"
                          }`}
                          title={`Rack ${rack}: ${isFull ? "Occupied" : "Empty"}`}
                        ></div>
                      );
                    })}
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-xs text-secondary font-mono">Đầu Dãy</span>
                    <span className="text-xs font-bold text-primary">{aisle.utilization} Đầy</span>
                    <span className="text-xs text-secondary font-mono">Cuối Dãy</span>
                  </div>
                </div>
              ))}
          </div>

          <button className="w-full mt-6 py-4 rounded-xl border-2 border-dashed border-outline-variant text-secondary hover:bg-surface-container hover:text-primary hover:border-primary transition-all font-bold flex items-center justify-center gap-2">
            <span className="material-symbols-outlined">add</span>
            Thêm Dãy Kệ Mới
          </button>
        </div>
      </div>
    </div>
  );
}
