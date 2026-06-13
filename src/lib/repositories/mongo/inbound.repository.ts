import { Inbound } from "@/types/models";
import { IBaseRepository } from "../base.repository";
import { getDb } from "@/lib/db/mongodb";

export class InboundMongoRepository implements IBaseRepository<Inbound> {
  private collectionName = "inbounds";

  private async getCollection() {
    const db = await getDb();
    return db.collection(this.collectionName);
  }

  private mapDocumentToInbound(doc: any): Inbound {
    const { _id, ...rest } = doc;
    return rest as Inbound;
  }

  async findAll(): Promise<Inbound[]> {
    const collection = await this.getCollection();
    const docs = await collection.find({}).toArray();
    return docs.map(this.mapDocumentToInbound);
  }

  async findById(id: string): Promise<Inbound | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOne({ id });
    return doc ? this.mapDocumentToInbound(doc) : null;
  }

  async create(item: Omit<Inbound, "id" | "createdAt" | "updatedAt">): Promise<Inbound> {
    const collection = await this.getCollection();
    const newInbound: Inbound = {
      ...item,
      id: `ASN-${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await collection.insertOne({ ...newInbound });
    return newInbound;
  }

  async update(id: string, item: Partial<Omit<Inbound, "id">>): Promise<Inbound | null> {
    const collection = await this.getCollection();
    const result = await collection.findOneAndUpdate(
      { id },
      { $set: { ...item, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
    return result ? this.mapDocumentToInbound(result) : null;
  }

  async delete(id: string): Promise<boolean> {
    const collection = await this.getCollection();
    const result = await collection.deleteOne({ id });
    return result.deletedCount === 1;
  }
}

export const inboundRepository = new InboundMongoRepository();
