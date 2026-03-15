import bcrypt from "bcrypt";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { prisma } from "./prisma";
import { AuthOptions } from "next-auth";

export const authOptions: AuthOptions = {
	adapter: PrismaAdapter(prisma),
	debug: process.env.NODE_ENV === "development",
  providers: [
    CredentialsProvider({
      name: "Credentials",
			credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
			async authorize(credentials) {
				if (!credentials?.email || !credentials.password) {
					throw new Error("Email and password are required");
				}

				const user = await prisma.user.findUnique({
					where: { email: credentials.email }
				});

				if (!user) {
					throw new Error("Invalid email or password");
				}

				const isValidPassword = await bcrypt.compare(
					credentials.password,
					user.hashedPassword
				)

				if (!isValidPassword) {
					throw new Error("Invalid email or password");
				}

				return user;
			},
    })
  ],

	session: {
		strategy: "jwt"
	},

	jwt: {
		secret: process.env.NEXTAUTH_JWT_SECRET,
	},
	
	secret: process.env.NEXTAUTH_SECRET,
};