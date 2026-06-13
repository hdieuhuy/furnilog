"use client";

import React, { useState } from "react";
import Link from "next/link";
import useSWR from "swr";
import { Product } from "@/types/models";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const { data: products, error, isLoading } = useSWR<Product[]>("/api/products", fetcher);

  const filteredProducts = (products || []).filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (error) return <div className="text-error p-8">Tải dữ liệu sản phẩm thất bại.</div>;


  return (
    <div className="max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">
            Quản Lý Sản Phẩm
          </h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            Quản lý kho nội thất, SKU và kiểm tra mức tồn kho hiện tại.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-6 py-2.5 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-all font-label-md text-label-md flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Lọc
          </button>
          <Link href="/inventory/new" className="px-6 py-2.5 rounded-xl bg-primary text-on-primary hover:shadow-lg transition-all font-label-md text-label-md font-bold flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            Thêm Sản Phẩm
          </Link>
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
              placeholder="Tìm kiếm theo mã SKU hoặc Tên Sản Phẩm..."
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-4 text-secondary text-sm">
            <span>Đang hiển thị {filteredProducts.length} mục</span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest border-b border-outline-variant/30 text-secondary font-label-md text-sm uppercase tracking-wider">
                <th className="p-4 pl-6 font-medium">Sản Phẩm / SKU</th>
                <th className="p-4 font-medium">Danh Mục</th>
                <th className="p-4 font-medium">Kích Thước (mm)</th>
                <th className="p-4 font-medium">Khối Lượng (kg)</th>
                <th className="p-4 font-medium text-right">Tồn Kho</th>
                <th className="p-4 font-medium text-center">Trạng Thái</th>
                <th className="p-4 pr-6 font-medium text-right">Hành Động</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-outline-variant/20 hover:bg-surface-container-lowest/50 transition-colors group"
                >
                  <td className="p-4 pl-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-secondary overflow-hidden border border-outline-variant/30">
                        <span className="material-symbols-outlined">chair</span>
                      </div>
                      <div>
                        <p className="font-bold text-on-surface">{product.name}</p>
                        <p className="text-xs text-secondary font-mono">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-on-surface-variant text-sm">
                    <span className="px-3 py-1 bg-surface-container rounded-full text-xs font-medium">
                      {product.category}
                    </span>
                  </td>
                  <td className="p-4 text-on-surface-variant text-sm">{product.dimensions}</td>
                  <td className="p-4 text-on-surface-variant text-sm">{product.weight} kg</td>
                  <td className="p-4 text-on-surface text-right font-bold">{product.stock}</td>
                  <td className="p-4 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        product.status === "In Stock"
                          ? "bg-success/10 text-success"
                          : product.status === "Low Stock"
                          ? "bg-warning/10 text-warning"
                          : "bg-error/10 text-error"
                      }`}
                    >
                      {product.status === "In Stock" ? "Còn Hàng" : product.status === "Low Stock" ? "Sắp Hết" : "Hết Hàng"}
                    </span>
                  </td>
                  <td className="p-4 pr-6 text-right">
                    <button className="p-2 rounded-lg text-secondary hover:text-primary hover:bg-primary/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button className="p-2 rounded-lg text-secondary hover:text-error hover:bg-error/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100">
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredProducts.length === 0 && (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-secondary">
                    <div className="flex flex-col items-center gap-4">
                      <span className="material-symbols-outlined text-4xl opacity-50">
                        inventory_2
                      </span>
                      <p>Không tìm thấy sản phẩm nào khớp với "{searchTerm}"</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-4 border-t border-outline-variant/30 flex justify-between items-center bg-surface-container-lowest text-sm text-secondary">
          <p>Hiển thị {filteredProducts.length > 0 ? 1 : 0} tới {filteredProducts.length} trong tổng số {products?.length || 0} kết quả</p>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors disabled:opacity-50">
              Trước
            </button>
            <button className="px-3 py-1 rounded-lg border border-outline-variant hover:bg-surface-container transition-colors disabled:opacity-50">
              Tiếp theo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
