import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req) {
    try {
        const { url, method, headers, body, params } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        const startTime = Date.now();

        // Prepare headers (remove host-specific ones if needed, though axios handles most)
        // We should probably allow the user to effectively "spoof" headers.

        const response = await axios({
            url,
            method,
            headers: headers || {},
            params: params || {},
            data: body || undefined,
            validateStatus: () => true, // resolve promise for any status code
        });

        const endTime = Date.now();
        const duration = endTime - startTime;

        // Axios headers are an object, usually fine to return directly
        return NextResponse.json({
            status: response.status,
            statusText: response.statusText,
            headers: response.headers,
            data: response.data,
            duration,
            size: JSON.stringify(response.data).length, // simplified size
        });

    } catch (error) {
        return NextResponse.json({
            status: 0,
            statusText: 'Error',
            error: error.message,
            data: null
        }, { status: 500 });
    }
}
