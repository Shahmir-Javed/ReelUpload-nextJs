import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/db'
import User from '@/models/User'

export async function POST(request: NextRequest) {
    await dbConnect()
    try {
        const { email, password } = await request.json()

        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }

            )
        }


        const existUser = await User.findOne({ email })
        if (existUser) {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 400 }
            )
        }
        await User.create({ email, password })
        return NextResponse.json(
            { message: "User created successfully" },
            { status: 201 }
        )
    }
    catch (error: any) {
        return NextResponse.json(
            { error: "failed to create user" },
            { status: 500 }
        )
    }
}

