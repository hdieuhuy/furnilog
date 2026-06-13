"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export function ProductForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    sku: "",
    category: "Sofa",
    length: "",
    width: "",
    height: "",
    weight: "",
    description: "",
    safetyStock: "5",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save
    console.log("Saving...", formData);
    router.push("/inventory");
  };

  return (
    <div className="max-w-4xl mx-auto w-full">
      {/* Page Header */}
      <div className="mb-8 flex items-center gap-4">
        <button
          onClick={() => router.back()}
          className="p-2 rounded-xl hover:bg-surface-container transition-colors text-secondary"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div>
          <h3 className="font-headline-lg text-3xl font-bold text-oak-dark">
            Thêm Sản Phẩm Mới
          </h3>
          <p className="font-body-md text-body-md text-secondary mt-1">
            Đăng ký mã SKU mới vào danh mục sản phẩm lưu kho.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bento-card glass-effect rounded-2xl p-8">
          <h4 className="font-headline-md text-xl font-bold mb-6 text-on-surface">Basic Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Product Name *</label>
              <input
                required
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Sofa Scandi Nỉ Xanh"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">SKU Code *</label>
              <div className="flex relative">
                <input
                  required
                  name="sku"
                  value={formData.sku}
                  onChange={handleChange}
                  placeholder="e.g. SF-SCANDI-NI-XANH-180"
                  className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none uppercase font-mono"
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors flex items-center"
                  title="Auto Generate SKU"
                >
                  <span className="material-symbols-outlined text-sm">auto_awesome</span>
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none appearance-none"
              >
                <option>Sofa</option>
                <option>Bàn</option>
                <option>Ghế</option>
                <option>Giường</option>
                <option>Tủ</option>
                <option>Décor</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Safety Stock Level</label>
              <input
                type="number"
                name="safetyStock"
                value={formData.safetyStock}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Physical Specs */}
        <div className="bento-card glass-effect rounded-2xl p-8">
          <h4 className="font-headline-md text-xl font-bold mb-6 text-on-surface">Physical Specifications</h4>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Length (mm)</label>
              <input
                type="number"
                name="length"
                value={formData.length}
                onChange={handleChange}
                placeholder="1800"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Width (mm)</label>
              <input
                type="number"
                name="width"
                value={formData.width}
                onChange={handleChange}
                placeholder="900"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Height (mm)</label>
              <input
                type="number"
                name="height"
                value={formData.height}
                onChange={handleChange}
                placeholder="850"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="font-label-md text-sm text-secondary font-bold">Weight (kg)</label>
              <input
                type="number"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                placeholder="45"
                className="w-full px-4 py-3 bg-surface-container-low border border-outline-variant/50 rounded-xl focus:ring-2 focus:ring-primary/50 transition-all outline-none"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-4">
          <Link
            href="/inventory"
            className="px-8 py-3 rounded-xl border border-outline-variant text-on-surface-variant hover:bg-surface-container transition-all font-label-md font-bold"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-primary text-on-primary hover:shadow-lg transition-all font-label-md font-bold"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}
