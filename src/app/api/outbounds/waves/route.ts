import { NextResponse } from "next/server";
import { outboundRepository } from "@/lib/repositories/mongo/outbound.repository";

export async function GET() {
  try {
    const waves = await outboundRepository.findAll();
    return NextResponse.json(waves);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch outbound waves" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.project || !body.items || !body.dueDate) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newWave = await outboundRepository.create({
      project: body.project,
      items: body.items,
      dueDate: body.dueDate,
      status: "Pending",
      progress: 0,
    });
    return NextResponse.json(newWave, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create outbound wave" },
      { status: 500 }
    );
  }
}
