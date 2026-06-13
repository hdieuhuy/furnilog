import { StorageZone } from "@/types/models";
import { IBaseRepository } from "../base.repository";

const initialData: StorageZone[] = [
  {
    id: "Z-A",
    name: "Zone A: Heavy Furniture",
    capacity: "85%",
    aisles: [
      { id: "A-01", name: "Aisle 01", type: "Sofa & Beds", utilization: "90%" },
      { id: "A-02", name: "Aisle 02", type: "Dining Tables", utilization: "80%" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "Z-B",
    name: "Zone B: Casegoods",
    capacity: "60%",
    aisles: [
      { id: "B-01", name: "Aisle 01", type: "Wardrobes", utilization: "65%" },
      { id: "B-02", name: "Aisle 02", type: "Cabinets", utilization: "55%" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "Z-C",
    name: "Zone C: Accessories & Décor",
    capacity: "45%",
    aisles: [
      { id: "C-01", name: "Aisle 01", type: "Lighting", utilization: "50%" },
      { id: "C-02", name: "Aisle 02", type: "Mirrors & Rugs", utilization: "40%" },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

class StorageMemoryRepository implements IBaseRepository<StorageZone> {
  private zones: StorageZone[] = [...initialData];

  async findAll(): Promise<StorageZone[]> {
    return this.zones;
  }

  async findById(id: string): Promise<StorageZone | null> {
    return this.zones.find((z) => z.id === id) || null;
  }

  async create(item: Omit<StorageZone, "id" | "createdAt" | "updatedAt">): Promise<StorageZone> {
    const newZone: StorageZone = {
      ...item,
      id: `Z-${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.zones.push(newZone);
    return newZone;
  }

  async update(id: string, item: Partial<Omit<StorageZone, "id">>): Promise<StorageZone | null> {
    const index = this.zones.findIndex((z) => z.id === id);
    if (index === -1) return null;

    const updated = {
      ...this.zones[index],
      ...item,
      updatedAt: new Date().toISOString(),
    };
    this.zones[index] = updated;
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const index = this.zones.findIndex((z) => z.id === id);
    if (index === -1) return false;

    this.zones.splice(index, 1);
    return true;
  }
}

export const storageRepository = new StorageMemoryRepository();
