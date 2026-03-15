import { isAuth } from "@/lib/isAuth";
import { NextResponse } from "next/server";

export async function GET() {
	const currentUser = await isAuth();	

	return NextResponse.json({ currentUser });
}