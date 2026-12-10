const { app } = require('@azure/functions');
const { EmailClient } = require('@azure/communication-email');
const { validate, overLimit } = require('../contact-rules');

let client;

function getClient() {
    client ??= new EmailClient(process.env.ACS_CONNECTION_STRING);
    return client;
}

app.http('contact', {
    methods: ['POST'],
    authLevel: 'anonymous',
    handler: async (request, context) => {
        let body;
        try {
            body = await request.json();
        } catch {
            return { status: 400, jsonBody: { error: 'Invalid request.' } };
        }

        // Honeypot: real users never see or fill this field
        if (body?.website) {
            return { status: 200, jsonBody: { ok: true } };
        }

        const result = validate(body);
        if (result.error) {
            return { status: 400, jsonBody: { error: result.error } };
        }

        const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
        if (overLimit(ip)) {
            return { status: 429, jsonBody: { error: 'Too many messages. Please try again later.' } };
        }

        try {
            const poller = await getClient().beginSend({
                senderAddress: process.env.CONTACT_SENDER,
                recipients: { to: [{ address: process.env.CONTACT_RECIPIENT }] },
                replyTo: [{ address: result.from }],
                content: {
                    subject: `[Portfolio] ${result.subject}`,
                    plainText: `From: ${result.from}\n\n${result.message}`,
                },
            });
            await poller.pollUntilDone();
        } catch (err) {
            context.error('Failed to send contact email', err);
            return { status: 502, jsonBody: { error: 'Message could not be sent. Please try again later.' } };
        }

        return { status: 200, jsonBody: { ok: true } };
    },
});
