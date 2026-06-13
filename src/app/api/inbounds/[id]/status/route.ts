import { NextResponse } from "next/server";
import { inboundRepository } from "@/lib/repositories/mongo/inbound.repository";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    if (!body.status) {
      return NextResponse.json({ error: "Missing status" }, { status: 400 });
    }

    const updated = await inboundRepository.update(params.id, { status: body.status });
    if (!updated) {
      return NextResponse.json({ error: "Inbound not found" }, { status: 404 });
    }
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update inbound status" },
      { status: 500 }
    );
  }
}
