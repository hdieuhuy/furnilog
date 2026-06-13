export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product extends BaseEntity {
  sku: string;
  name: string;
  category: string;
  dimensions: string; // length x width x height
  weight: number;
  stock: number;
  safetyStock: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
}

export interface Inbound extends BaseEntity {
  date: string;
  supplier: string;
  items: number;
  dock: string;
  status: "Pending" | "Receiving" | "Completed";
}

export interface StorageAisle {
  id: string;
  name: string;
  type: string;
  utilization: string;
}

export interface StorageZone extends BaseEntity {
  name: string;
  capacity: string;
  aisles: StorageAisle[];
}

export interface OutboundWave extends BaseEntity {
  project: string;
  items: number;
  progress: number;
  dueDate: string;
  status: "Pending" | "Picking" | "Packed";
}

export interface ProjectItem {
  sku: string;
  qty: number;
  received: number;
  allocated: boolean;
}

export interface Project extends BaseEntity {
  name: string;
  client: string;
  progress: number;
  status: "Active" | "Completed" | "Delayed";
  items: ProjectItem[];
}
