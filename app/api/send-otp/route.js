import { NextResponse } from 'next/server';

export async function POST(request) {
    const META_ACCESS_TOKEN = process.env.META_ACCESS_TOKEN;
    const PHONE_NUMBER_ID = process.env.META_PHONE_NUMBER_ID;

    // Validate environment variables
    if (!META_ACCESS_TOKEN || !PHONE_NUMBER_ID) {
        console.error('[OTP ERROR] Missing environment variables:', {
            hasToken: !!META_ACCESS_TOKEN,
            hasPhoneId: !!PHONE_NUMBER_ID
        });
        return NextResponse.json({
            success: false,
            error: { message: 'Server configuration error: Missing WhatsApp API credentials' }
        }, { status: 500 });
    }

    try {
        const body = await request.json();
        const { phoneNumber, otp } = body;

        let cleanPhone = phoneNumber.replace(/[\s\+\-]/g, '');
        if (cleanPhone.length === 10) cleanPhone = cleanPhone;

        console.log(`\n\n--- [OTP DEBUG START] ---`);
        console.log(`Timestamp: ${new Date().toISOString()}`);
        console.log(`Target Phone: ${cleanPhone}`);
        console.log(`Phone ID: ${PHONE_NUMBER_ID}`);
        console.log(`Access Token (Prefix): ${META_ACCESS_TOKEN.substring(0, 15)}...`);

        const url = `https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`;

        // 1. Try sending the OTP as a direct text.
        // This often fails if the user hasn't messaged the bot recently (24h Window).
        const textPayload = {
            messaging_product: "whatsapp",
            recipient_type: "individual",
            to: cleanPhone,
            type: "text",
            text: { body: `Your Verification Code: ${otp}` }
        };

        console.log(`[OTP DEBUG] Attempt 1: Direct Text Payload:`, JSON.stringify(textPayload));

        const resText = await fetch(url, {
            method: "POST",
            headers: { "Authorization": `Bearer ${META_ACCESS_TOKEN}`, "Content-Type": "application/json" },
            body: JSON.stringify(textPayload)
        });

        const dataText = await resText.json();
        console.log(`[OTP DEBUG] Attempt 1 Response (${resText.status}):`, JSON.stringify(dataText, null, 2));

        if (resText.ok) {
            console.log(`--- [OTP DEBUG END: SUCCESS (Text)] ---\n\n`);
            return NextResponse.json({ success: true, method: "text", data: dataText });
        }

        // 2. If text failed, check if it's the 24h window issue or generic permissions.
        console.warn(`[OTP DEBUG] Direct text failed. Trying template fallback...`);

        // Fallback: Send 'hello_world' template just to trigger the user's phone.
        // This confirms the API is working, even if we can't send the specific OTP yet.
        const templatePayload = {
            messaging_product: "whatsapp",
            to: cleanPhone,
            type: "template",
            template: {
                name: "hello_world",
                language: { code: "en_US" }
            }
        };

        console.log(`[OTP DEBUG] Attempt 2: Template Payload:`, JSON.stringify(templatePayload));

        const resTemplate = await fetch(url, {
            method: "POST",
            headers: { "Authorization": `Bearer ${META_ACCESS_TOKEN}`, "Content-Type": "application/json" },
            body: JSON.stringify(templatePayload)
        });

        const dataTemplate = await resTemplate.json();
        console.log(`[OTP DEBUG] Attempt 2 Response (${resTemplate.status}):`, JSON.stringify(dataTemplate, null, 2));

        if (resTemplate.ok) {
            console.log(`--- [OTP DEBUG END: PARTIAL SUCCESS (Template)] ---\n\n`);
            // We successfully sent a template, but NOT the OTP.
            // We must tell the frontend to warn the user.
            return NextResponse.json({
                success: false,
                error: {
                    message: "Window Closed",
                    detail: "Could not send OTP text. Sent 'Hello World' template instead. Please REPLY to that message on WhatsApp, then try again."
                },
                data: dataTemplate
            }, { status: 400 });
        }

        // Both failed
        return NextResponse.json({ success: false, error: dataText }, { status: 400 });

    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
