import { NextResponse } from "next/server";
import { outboundRepository } from "@/lib/repositories/mongo/outbound.repository";

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    if (typeof body.progress !== "number") {
      return NextResponse.json({ error: "Missing or invalid progress" }, { status: 400 });
    }

    let newStatus: "Pending" | "Picking" | "Packed" = "Picking";
    if (body.progress === 100) newStatus = "Packed";
    if (body.progress === 0) newStatus = "Pending";

    const updated = await outboundRepository.update(params.id, { 
      progress: body.progress,
      status: newStatus 
    });
    
    if (!updated) {
      return NextResponse.json({ error: "Wave not found" }, { status: 404 });
    }
    
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update wave progress" },
      { status: 500 }
    );
  }
}
