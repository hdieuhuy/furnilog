import { Project } from "@/types/models";
import { IBaseRepository } from "../base.repository";
import { getDb } from "@/lib/db/mongodb";

export class ProjectMongoRepository implements IBaseRepository<Project> {
  private collectionName = "projects";

  private async getCollection() {
    const db = await getDb();
    return db.collection(this.collectionName);
  }

  private mapDocumentToProject(doc: any): Project {
    const { _id, ...rest } = doc;
    return rest as Project;
  }

  async findAll(): Promise<Project[]> {
    const collection = await this.getCollection();
    const docs = await collection.find({}).toArray();
    return docs.map(this.mapDocumentToProject);
  }

  async findById(id: string): Promise<Project | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOne({ id });
    return doc ? this.mapDocumentToProject(doc) : null;
  }

  async create(item: Omit<Project, "id" | "createdAt" | "updatedAt">): Promise<Project> {
    const collection = await this.getCollection();
    const newProject: Project = {
      ...item,
      id: `PRJ-${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await collection.insertOne({ ...newProject });
    return newProject;
  }

  async update(id: string, item: Partial<Omit<Project, "id">>): Promise<Project | null> {
    const collection = await this.getCollection();
    const result = await collection.findOneAndUpdate(
      { id },
      { $set: { ...item, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
    return result ? this.mapDocumentToProject(result) : null;
  }

  async delete(id: string): Promise<boolean> {
    const collection = await this.getCollection();
    const result = await collection.deleteOne({ id });
    return result.deletedCount === 1;
  }
}

export const projectRepository = new ProjectMongoRepository();
