import { NextResponse } from "next/server";
import type { LiveScore } from "@/types/live-score";

const liveScore: LiveScore = {
  playerOne: "Naomi O.",
  playerTwo: "Anindita R.",
  playerOneCountry: "Japan",
  playerTwoCountry: "Indonesia",
  score: "6-4, 3-6, 2-1",
  set: "Set 3",
  status: "LIVE",
  date: "18 January 2020",
};

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 600));

  return NextResponse.json(liveScore);
}
