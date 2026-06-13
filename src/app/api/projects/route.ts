import { NextResponse } from "next/server";
import { projectRepository } from "@/lib/repositories/mongo/project.repository";

export async function GET() {
  try {
    const projects = await projectRepository.findAll();
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.name || !body.client) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const newProject = await projectRepository.create({
      name: body.name,
      client: body.client,
      progress: 0,
      status: "Active",
      items: body.items || [],
    });
    return NextResponse.json(newProject, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 }
    );
  }
}
