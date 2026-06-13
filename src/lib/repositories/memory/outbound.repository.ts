import { OutboundWave } from "@/types/models";
import { IBaseRepository } from "../base.repository";

const initialData: OutboundWave[] = [
  {
    id: "WAVE-001",
    project: "Dự Án Vinhome Sala - Căn 801",
    items: 24,
    status: "Picking",
    progress: 45,
    dueDate: "Today, 14:00",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "WAVE-002",
    project: "Showroom Q1 - Đợt bổ sung",
    items: 8,
    status: "Pending",
    progress: 0,
    dueDate: "Tomorrow, 09:00",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "WAVE-003",
    project: "Khách lẻ - Anh Tuấn (Q.7)",
    items: 3,
    status: "Packed",
    progress: 100,
    dueDate: "Today, 16:30",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

class OutboundMemoryRepository implements IBaseRepository<OutboundWave> {
  private waves: OutboundWave[] = [...initialData];

  async findAll(): Promise<OutboundWave[]> {
    return this.waves;
  }

  async findById(id: string): Promise<OutboundWave | null> {
    return this.waves.find((w) => w.id === id) || null;
  }

  async create(item: Omit<OutboundWave, "id" | "createdAt" | "updatedAt">): Promise<OutboundWave> {
    const newWave: OutboundWave = {
      ...item,
      id: `WAVE-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.waves.unshift(newWave);
    return newWave;
  }

  async update(id: string, item: Partial<Omit<OutboundWave, "id">>): Promise<OutboundWave | null> {
    const index = this.waves.findIndex((w) => w.id === id);
    if (index === -1) return null;

    const updated = {
      ...this.waves[index],
      ...item,
      updatedAt: new Date().toISOString(),
    };
    this.waves[index] = updated;
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const index = this.waves.findIndex((w) => w.id === id);
    if (index === -1) return false;

    this.waves.splice(index, 1);
    return true;
  }
}

export const outboundRepository = new OutboundMemoryRepository();
