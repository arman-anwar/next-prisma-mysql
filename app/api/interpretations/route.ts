// import { createConnection } from "@/lib/mysql";
import { prisma } from "@/lib/db_client";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const interpretations = await prisma.interpretations.findMany();

    return NextResponse.json(interpretations);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch interpretations" },
      {
        status: 500,
      }
    );
  }
}
