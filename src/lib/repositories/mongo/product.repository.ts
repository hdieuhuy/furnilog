import { Product } from "@/types/models";
import { IBaseRepository } from "../base.repository";
import { getDb } from "@/lib/db/mongodb";

export class ProductMongoRepository implements IBaseRepository<Product> {
  private collectionName = "products";

  private async getCollection() {
    const db = await getDb();
    return db.collection(this.collectionName);
  }

  private mapDocumentToProduct(doc: any): Product {
    const { _id, ...rest } = doc;
    return rest as Product;
  }

  async findAll(): Promise<Product[]> {
    const collection = await this.getCollection();
    const docs = await collection.find({}).toArray();
    return docs.map(this.mapDocumentToProduct);
  }

  async findById(id: string): Promise<Product | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOne({ id });
    return doc ? this.mapDocumentToProduct(doc) : null;
  }

  async create(item: Omit<Product, "id" | "createdAt" | "updatedAt">): Promise<Product> {
    const collection = await this.getCollection();
    const newProduct: Product = {
      ...item,
      id: Math.random().toString(36).substring(2, 11),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await collection.insertOne({ ...newProduct });
    return newProduct;
  }

  async update(id: string, item: Partial<Omit<Product, "id">>): Promise<Product | null> {
    const collection = await this.getCollection();
    const result = await collection.findOneAndUpdate(
      { id },
      { $set: { ...item, updatedAt: new Date().toISOString() } },
      { returnDocument: "after" }
    );
    return result ? this.mapDocumentToProduct(result) : null;
  }

  async delete(id: string): Promise<boolean> {
    const collection = await this.getCollection();
    const result = await collection.deleteOne({ id });
    return result.deletedCount === 1;
  }
}

export const productRepository = new ProductMongoRepository();
