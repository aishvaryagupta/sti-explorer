import { NextResponse } from "next/server";
import { getAllSharks } from "@/lib/queries";

export async function GET() {
  const sharks = await getAllSharks();
  return NextResponse.json(sharks);
}
