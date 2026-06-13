import { NextResponse } from "next/server";
import { inboundRepository } from "@/lib/repositories/mongo/inbound.repository";

export async function GET() {
  try {
    const inbounds = await inboundRepository.findAll();
    return NextResponse.json(inbounds);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch inbounds" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.supplier || !body.items || !body.dock) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newInbound = await inboundRepository.create({
      ...body,
      status: "Pending",
      date: body.date || new Date().toISOString().split("T")[0],
    });
    return NextResponse.json(newInbound, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create inbound" },
      { status: 500 }
    );
  }
}
