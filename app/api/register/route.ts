import bcrypt from "bcrypt";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
	const { name, email, password } = await request.json();
	
	if (!name || !email || !password) {
		return NextResponse.json(
			{ error: "Name, email, and password are required" }, 
			{ status: 400 }
		);
	}

	try {
		const hashedPassword = await bcrypt.hash(password, 10);

		await prisma.user.create({
			data: {
				name,
				email,
				hashedPassword,
			},
		});

		return NextResponse.json(
			{ message: "User registered successfully" }, 
			{ status: 201 }
		);
	} catch (error) {
		console.error("Error registering user:", error);
		
		return NextResponse.json(
			{ error: "Failed to register user" }, 
			{ status: 500 }
		);
	}
}