"use client";

import React, { useState, useEffect } from "react";
import useSWR from "swr";
import { Project } from "@/types/models";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function ProjectInventoryList() {
  const { data: projects, error, isLoading } = useSWR<Project[]>("/api/projects", fetcher);
  const [activeProject, setActiveProject] = useState<string>("");

  useEffect(() => {
    if (projects && projects.length > 0 && !activeProject) {
      setActiveProject(projects[0].id);
    }
  }, [projects, activeProject]);

  if (error) return <div className="text-error p-8">Tải dữ liệu dự án thất bại.</div>;

  const project = (projects || []).find(p => p.id === activeProject);


  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">
            Kho Dự Án
          </h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            Theo dõi và quản lý hàng hóa được phân bổ cứng cho các dự án nội thất cụ thể.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-all font-label-md text-label-md flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Lọc
          </button>
          <button className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:shadow-lg transition-all font-label-md text-label-md font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Thêm Dự Án
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Col: Projects List */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <div className="relative w-full mb-2">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
              search
            </span>
            <input
              className="pl-10 pr-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl w-full font-label-md text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              placeholder="Tìm kiếm dự án..."
              type="text"
            />
          </div>

          <div className="space-y-4">
            {(projects || []).map((prj) => (
              <button
                key={prj.id}
                onClick={() => setActiveProject(prj.id)}
                className={`w-full text-left p-6 rounded-2xl transition-all ${
                  activeProject === prj.id
                    ? "bg-primary text-on-primary shadow-lg scale-[1.02]"
                    : "bento-card glass-effect hover:bg-surface-container"
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h5 className={`font-headline-md font-bold text-lg line-clamp-1 ${activeProject === prj.id ? "text-on-primary" : "text-on-surface"}`}>{prj.name}</h5>
                </div>
                <p className={`text-sm mb-4 ${activeProject === prj.id ? "text-primary-container" : "text-secondary"}`}>Khách hàng: {prj.client}</p>
                
                <div>
                  <div className={`flex justify-between text-xs font-bold mb-1 ${activeProject === prj.id ? "text-on-primary" : "text-primary"}`}>
                    <span>Hàng đã phân bổ</span>
                    <span>{prj.progress}%</span>
                  </div>
                  <div className={`w-full rounded-full h-2 overflow-hidden ${activeProject === prj.id ? "bg-black/10" : "bg-surface-container-high"}`}>
                    <div className={`${activeProject === prj.id ? "bg-white" : "bg-primary"} h-full rounded-full transition-all`} style={{ width: `${prj.progress}%` }}></div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Col: Project Details & Items */}
        <div className="col-span-12 lg:col-span-8 bento-card glass-effect rounded-2xl p-8 flex flex-col min-h-[600px]">
          {project ? (
            <>
              <div className="flex justify-between items-center mb-8 pb-6 border-b border-outline-variant/30">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold font-mono">
                      {project.id}
                    </span>
                    <span className="px-3 py-1 bg-success/10 text-success rounded-full text-xs font-bold">
                      {project.status}
                    </span>
                  </div>
                  <h4 className="font-headline-md text-2xl font-bold text-oak-dark">
                    {project.name}
                  </h4>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-all">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-oak-dark text-on-oak-dark hover:shadow-lg transition-all font-label-md text-sm font-bold flex items-center gap-2">
                    Yêu Cầu Xuất Kho
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <h5 className="font-headline-md text-lg font-bold text-on-surface mb-4">Danh Sách Vật Tư (BOM) & Phân Bổ</h5>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-surface-container-lowest border-b border-outline-variant/30 text-secondary font-label-md text-sm uppercase tracking-wider">
                        <th className="p-4 font-medium">SKU / Linh Kiện</th>
                        <th className="p-4 font-medium text-center">Yêu Cầu</th>
                        <th className="p-4 font-medium text-center">Đã Phân Bổ</th>
                        <th className="p-4 font-medium text-center">Trạng Thái</th>
                        <th className="p-4 font-medium text-right">Hành Động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {project.items.map((item, i) => {
                        const isComplete = item.received === item.qty;
                        return (
                          <tr key={i} className="border-b border-outline-variant/20 hover:bg-surface-container-lowest/50 transition-colors">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <span className={`material-symbols-outlined ${isComplete ? "text-success" : "text-warning"}`}>
                                  {isComplete ? "check_circle" : "pending"}
                                </span>
                                <span className="font-bold font-mono text-sm">{item.sku}</span>
                              </div>
                            </td>
                            <td className="p-4 text-center font-bold">{item.qty}</td>
                            <td className="p-4 text-center">
                              <span className={`font-bold ${isComplete ? "text-success" : "text-error"}`}>
                                {item.received}
                              </span>
                            </td>
                            <td className="p-4 text-center">
                              {item.allocated ? (
                                <span className="px-2 py-1 bg-brass-accent/10 text-brass-accent rounded text-xs font-bold border border-brass-accent/20 flex items-center gap-1 justify-center w-max mx-auto">
                                  <span className="material-symbols-outlined text-[12px]">lock</span>
                                  Đã Phân Bổ Cứng
                                </span>
                              ) : (
                                <span className="text-xs text-secondary italic">Chờ Nhập Hàng</span>
                              )}
                            </td>
                            <td className="p-4 text-right">
                              <button className="text-primary hover:underline text-sm font-bold">Chi Tiết</button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-secondary">
              Chọn một dự án để xem chi tiết
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
