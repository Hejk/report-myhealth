import { NextResponse } from 'next/server';

export async function POST(request) {
    try {
        const { code } = await request.json();

        // If check is disabled on server (no env var), allow all
        // But in this case we know user wants protection
        if (!process.env.INVITE_CODE) {
            return NextResponse.json({ success: true });
        }

        if (code === process.env.INVITE_CODE) {
            return NextResponse.json({ success: true });
        } else {
            return NextResponse.json(
                { success: false, error: 'Invalid Code' },
                { status: 401 }
            );
        }
    } catch (e) {
        return NextResponse.json(
            { success: false, error: e.message },
            { status: 500 }
        );
    }
}
