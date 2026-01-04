import { NextResponse } from 'next/server';
import { app } from '@/lib/workflow';

export async function POST(request) {
    try {
        // [AUTH] Verify Invite Code
        const inviteCode = request.headers.get('x-invite-code');
        if (process.env.INVITE_CODE && inviteCode !== process.env.INVITE_CODE) {
            return NextResponse.json(
                { success: false, error: 'Unauthorized: Invalid Invite Code' },
                { status: 401 }
            );
        }

        // Get the uploaded images from formData
        const formData = await request.formData();
        const files = formData.getAll('file'); // Get all files with key 'file'

        if (!files || files.length === 0) {
            return NextResponse.json(
                { success: false, error: 'No file uploaded' },
                { status: 400 }
            );
        }

        console.log(`Processing ${files.length} uploads...`);

        // Convert all images to base64
        const imagesData = await Promise.all(files.map(async (file) => {
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);
            return buffer.toString('base64');
        }));

        // Use the mime type of the first file (assuming all are images)
        const mimeType = files[0].type;
        const filename = files.map(f => f.name).join(', ');

        // Pass image data to LangGraph workflow
        const initialState = {
            images_data: imagesData, // Array of base64 strings
            mime_type: mimeType,
            filename: filename
        };

        const result = await app.invoke(initialState);

        return NextResponse.json({
            success: true,
            data: result
        });

    } catch (error) {
        console.error("Analysis Error:", error);
        return NextResponse.json(
            { success: false, error: error.message || "Failed to analyze report" },
            { status: 500 }
        );
    }
}
