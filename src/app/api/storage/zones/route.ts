import { NextResponse } from "next/server";
import { storageRepository } from "@/lib/repositories/mongo/storage.repository";

export async function GET() {
  try {
    const zones = await storageRepository.findAll();
    return NextResponse.json(zones);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch storage zones" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.capacity) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newZone = await storageRepository.create({
      name: body.name,
      capacity: body.capacity,
      aisles: body.aisles || [],
    });
    return NextResponse.json(newZone, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create storage zone" },
      { status: 500 }
    );
  }
}
