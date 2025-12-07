// import { createConnection } from "@/lib/mysql";
import { prisma } from "@/lib/db_client";
import { NextRequest, NextResponse } from "next/server";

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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const newProducts = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description,
        price: body.price,
        category: body.category,
      },
    });

    return Response.json(newProducts, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products" },
      {
        status: 500,
      }
    );
  }
}
