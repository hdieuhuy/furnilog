import { OutboundWave } from "@/types/models";
import { IBaseRepository } from "../base.repository";
import { getDb } from "@/lib/db/mongodb";

export class OutboundMongoRepository implements IBaseRepository<OutboundWave> {
  private collectionName = "outboundWaves";

  private async getCollection() {
    const db = await getDb();
    return db.collection(this.collectionName);
  }

  private mapDocumentToOutboundWave(doc: any): OutboundWave {
    const { _id, ...rest } = doc;
    return rest as OutboundWave;
  }

  async findAll(): Promise<OutboundWave[]> {
    const collection = await this.getCollection();
    const docs = await collection.find({}).toArray();
    return docs.map(this.mapDocumentToOutboundWave);
  }

  async findById(id: string): Promise<OutboundWave | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOne({ id });
    return doc ? this.mapDocumentToOutboundWave(doc) : null;
  }

  async create(item: Omit<OutboundWave, "id" | "createdAt" | "updatedAt">): Promise<OutboundWave> {
    const collection = await this.getCollection();
    const newOutboundWave: OutboundWave = {
      ...item,
      id: `WAVE-${Math.random().toString(36).substring(7).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await collection.insertOne({ ...newOutboundWave });
    return newOutboundWave;
  }

  async update(id: string, item: Partial<Omit<OutboundWave, "id">>): Promise<OutboundWave | null> {
    const collection = await this.getCollection();
    const result = await collection.findOneAndUpdate(
      { id },
      { $set: { ...item, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
    return result ? this.mapDocumentToOutboundWave(result) : null;
  }

  async delete(id: string): Promise<boolean> {
    const collection = await this.getCollection();
    const result = await collection.deleteOne({ id });
    return result.deletedCount === 1;
  }
}

export const outboundRepository = new OutboundMongoRepository();
