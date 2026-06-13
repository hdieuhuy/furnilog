import { Project } from "@/types/models";
import { IBaseRepository } from "../base.repository";

const initialData: Project[] = [
  {
    id: "PRJ-VIN-SALA",
    name: "Dự Án Vinhome Sala - Căn 801",
    client: "Mr. Tuấn Anh",
    progress: 85,
    status: "Active",
    items: [
      { sku: "SF-SCANDI-NI-XANH", qty: 1, received: 1, allocated: true },
      { sku: "BA-OAK-NATURAL", qty: 1, received: 1, allocated: true },
      { sku: "GA-LEATHER-BROWN", qty: 4, received: 2, allocated: false },
      { sku: "TU-QUANAO-MDF-WHITE", qty: 2, received: 2, allocated: true },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "PRJ-AQUA-CITY",
    name: "Biệt thự Aqua City - Phân khu Elite",
    client: "Mrs. Lan",
    progress: 30,
    status: "Active",
    items: [
      { sku: "GI-KING-LEATHER-BROWN", qty: 1, received: 0, allocated: false },
      { sku: "DE-PENDANT-BRASS", qty: 5, received: 5, allocated: true },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

class ProjectMemoryRepository implements IBaseRepository<Project> {
  private projects: Project[] = [...initialData];

  async findAll(): Promise<Project[]> {
    return this.projects;
  }

  async findById(id: string): Promise<Project | null> {
    return this.projects.find((p) => p.id === id) || null;
  }

  async create(item: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<Project> {
    const newProject: Project = {
      ...item,
      id: `PRJ-${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.projects.unshift(newProject);
    return newProject;
  }

  async update(id: string, item: Partial<Omit<Project, "id">>): Promise<Project | null> {
    const index = this.projects.findIndex((p) => p.id === id);
    if (index === -1) return null;

    const updated = {
      ...this.projects[index],
      ...item,
      updatedAt: new Date().toISOString(),
    };
    this.projects[index] = updated;
    return updated;
  }

  async delete(id: string): Promise<boolean> {
    const index = this.projects.findIndex((p) => p.id === id);
    if (index === -1) return false;

    this.projects.splice(index, 1);
    return true;
  }
}

export const projectRepository = new ProjectMemoryRepository();
