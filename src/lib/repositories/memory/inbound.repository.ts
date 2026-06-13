import { Inbound } from "@/types/models";
import { IBaseRepository } from "../base.repository";

const initialData: Inbound[] = [
  {
    id: "ASN-001",
    date: "2026-06-14",
    supplier: "Mộc Xưởng Alpha",
    items: 45,
    status: "Pending",
    dock: "Dock A",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ASN-002",
    date: "2026-06-13",
    supplier: "Gia công Da Cao Cấp",
    items: 12,
    status: "Receiving",
    dock: "Dock B",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "ASN-003",
    date: "2026-06-12",
    supplier: "Xưởng Mộc Bình Dương",
    items: 150,
    status: "Completed",
    dock: "Dock A",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

class InboundMemoryRepository implements IBaseRepository<Inbound> {
  private inbounds: Inbound[] = [...initialData];

  async findAll(): Promise<Inbound[]> {
    return this.inbounds;
  }

  async findById(id: string): Promise<Inbound | null> {
    return this.inbounds.find((i) => i.id === id) || null;
  }

  async create(item: Omit<Inbound, "id" | "createdAt" | "updatedAt">): Promise<Inbound> {
    const newInbound: Inbound = {
      ...item,
      id: `ASN-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.inbounds.unshift(newInbound);
    return newInbound;
  }

  async update(id: string, item: Partial<Omit<Inbound, "id">>): Promise<Inbound | null> {
    const index = this.inbounds.findIndex((i) => i.id === id);
    if (index === -1) return null;

    const updated = {
      ...this.inbounds[index],
      ...item,
      updatedAt: new Date().toISOString(),
    };
    this.inbounds[index] = updated;
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const index = this.inbounds.findIndex((i) => i.id === id);
    if (index === -1) return false;

    this.inbounds.splice(index, 1);
    return true;
  }
}

export const inboundRepository = new InboundMemoryRepository();
