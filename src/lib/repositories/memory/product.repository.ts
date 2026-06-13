import { Product } from "@/types/models";
import { IBaseRepository } from "../base.repository";

// Mock data based on Furnilog's needs
const initialData: Product[] = [
  {
    id: "1",
    sku: "SF-SCANDI-NI-XANH-180",
    name: "Sofa Scandi Nỉ Xanh",
    category: "Sofa",
    dimensions: "1800x900x850",
    weight: 45,
    stock: 12,
    safetyStock: 5,
    status: "In Stock",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    sku: "BA-OAK-NATURAL-160",
    name: "Bàn Ăn Gỗ Sồi Tự Nhiên",
    category: "Bàn",
    dimensions: "1600x800x750",
    weight: 35,
    stock: 5,
    safetyStock: 5,
    status: "Low Stock",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    sku: "GI-KING-LEATHER-BROWN",
    name: "Giường King Da Bọc Cảm Hứng Ý",
    category: "Giường",
    dimensions: "2000x2200x1100",
    weight: 85,
    stock: 0,
    safetyStock: 2,
    status: "Out of Stock",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    sku: "TU-QUANAO-MDF-WHITE-200",
    name: "Tủ Quần Áo MDF Sơn Trắng",
    category: "Tủ",
    dimensions: "2000x600x2400",
    weight: 120,
    stock: 8,
    safetyStock: 3,
    status: "In Stock",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

class ProductMemoryRepository implements IBaseRepository<Product> {
  private products: Product[] = [...initialData];

  async findAll(): Promise<Product[]> {
    return this.products;
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.find((p) => p.id === id) || null;
  }

  async create(item: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> {
    const newProduct: Product = {
      ...item,
      id: Math.random().toString(36).substring(7),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  async update(id: string, item: Partial<Omit<Product, "id">>): Promise<Product | null> {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updatedProduct = {
      ...this.products[index],
      ...item,
      updatedAt: new Date().toISOString(),
    };
    this.products[index] = updatedProduct;
    return updatedProduct;
  }

  async delete(id: string): Promise<boolean> {
    const index = this.products.findIndex((p) => p.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    return true;
  }
}

// Singleton instance
export const productRepository = new ProductMemoryRepository();
