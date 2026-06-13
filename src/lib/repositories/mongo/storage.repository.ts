import { StorageZone } from "@/types/models";
import { IBaseRepository } from "../base.repository";
import { getDb } from "@/lib/db/mongodb";

export class StorageMongoRepository implements IBaseRepository<StorageZone> {
  private collectionName = "storageZones";

  private async getCollection() {
    const db = await getDb();
    return db.collection(this.collectionName);
  }

  private mapDocumentToStorageZone(doc: any): StorageZone {
    const { _id, ...rest } = doc;
    return rest as StorageZone;
  }

  async findAll(): Promise<StorageZone[]> {
    const collection = await this.getCollection();
    const docs = await collection.find({}).toArray();
    return docs.map(this.mapDocumentToStorageZone);
  }

  async findById(id: string): Promise<StorageZone | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOne({ id });
    return doc ? this.mapDocumentToStorageZone(doc) : null;
  }

  async create(item: Omit<StorageZone, "id" | "createdAt" | "updatedAt">): Promise<StorageZone> {
    const collection = await this.getCollection();
    const newStorageZone: StorageZone = {
      ...item,
      id: `Z-${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await collection.insertOne({ ...newStorageZone });
    return newStorageZone;
  }

  async update(id: string, item: Partial<Omit<StorageZone, "id">>): Promise<StorageZone | null> {
    const collection = await this.getCollection();
    const result = await collection.findOneAndUpdate(
      { id },
      { $set: { ...item, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
    return result ? this.mapDocumentToStorageZone(result) : null;
  }

  async delete(id: string): Promise<boolean> {
    const collection = await this.getCollection();
    const result = await collection.deleteOne({ id });
    return result.deletedCount === 1;
  }
}

export const storageRepository = new StorageMongoRepository();
