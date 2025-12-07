// import { createConnection } from "@/lib/mysql";
import { prisma } from "@/lib/db_client";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const products = await prisma.product.findMany();

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      {
        status: 500,
      }
    );
  }
}
