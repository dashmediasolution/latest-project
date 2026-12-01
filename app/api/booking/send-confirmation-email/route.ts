
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

type Passenger = {
    type?: string;
    firstName?: string;
    lastName?: string;
};

type BookingPayload = {
    passengerData: {
        passengers?: Passenger[];
        contact?: {
            email?: string;
            countryCode?: string;
            phone?: string;
        };
        specialRequests?: string;
    };
    flightSearchData?: Record<string, unknown>;
    selectedFlightOffer?: Record<string, unknown>;
};

function escapeHtml(value: unknown): string {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function formatLabel(value: string): string {
    return value
        .replace(/([a-z])([A-Z])/g, "$1 $2")
        .replace(/[_-]/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function collectDetails(
    data: Record<string, unknown>,
    prefix = "",
    result: Array<[string, string]> = []
): Array<[string, string]> {
    const excludedKeys =
        /(^id$|token|secret|password|authorization|metadata|raw|expires|created_at)/i;

    for (const [key, value] of Object.entries(data)) {
        if (excludedKeys.test(key) || value === null || value === undefined) {
            continue;
        }

        const label = prefix
            ? `${prefix} / ${formatLabel(key)}`
            : formatLabel(key);

        if (typeof value === "object" && !Array.isArray(value)) {
            collectDetails(
                value as Record<string, unknown>,
                label,
                result
            );
        } else if (Array.isArray(value)) {
            value.forEach((item, index) => {
                if (typeof item === "object" && item !== null) {
                    collectDetails(
                        item as Record<string, unknown>,
                        `${label} ${index + 1}`,
                        result
                    );
                } else if (item !== null && item !== undefined) {
                    result.push([`${label} ${index + 1}`, String(item)]);
                }
            });
        } else {
            result.push([label, String(value)]);
        }

        if (result.length >= 40) break;
    }

    return result.slice(0, 40);
}

function detailsTable(details: Array<[string, string]>): string {
    if (!details.length) {
        return "<p>No additional details provided.</p>";
    }

    return `
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${details.map(([label, value]) => `
                <tr>
                    <td style="padding:10px;border-bottom:1px solid #e5e7eb;color:#64748b;width:40%;">
                        ${escapeHtml(label)}
                    </td>
                    <td style="padding:10px;border-bottom:1px solid #e5e7eb;color:#0f172a;font-weight:600;">
                        ${escapeHtml(value)}
                    </td>
                </tr>
            `).join("")}
        </table>
    `;
}

function emailLayout(content: string): string {
    return `
        <div style="background:#f1f5f9;padding:30px 12px;font-family:Arial,sans-serif;">
            <div style="max-width:650px;margin:auto;background:#ffffff;border-radius:12px;overflow:hidden;">
                <div style="background:#005049;padding:24px 30px;color:#ffffff;">
                    <h1 style="margin:0;font-size:22px;">FlightBooking</h1>
                    <p style="margin:8px 0 0;font-size:13px;color:#d1e7e4;">
                        Your journey, our priority
                    </p>
                </div>
                <div style="padding:28px 24px;color:#334155;line-height:1.6;">
                    ${content}
                </div>
                <div style="padding:18px 24px;background:#f8fafc;color:#64748b;font-size:12px;text-align:center;">
                    This is an automated booking request email. Please do not reply directly unless instructed.
                </div>
            </div>
        </div>
    `;
}

export async function POST(request: Request) {
    try {
        const apiKey = process.env.RESEND_API_KEY;
        const from = process.env.EMAIL_FROM;
        const adminEmail = process.env.ADMIN_EMAIL;

        if (!apiKey || !from || !adminEmail) {
            return Response.json(
                { success: false, message: "Email configuration is incomplete." },
                { status: 500 }
            );
        }

        const body = (await request.json()) as BookingPayload;

        const passengerData = body.passengerData;
        const customerEmail = passengerData?.contact?.email?.trim();

        if (!customerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
            return Response.json(
                { success: false, message: "A valid customer email is required." },
                { status: 400 }
            );
        }

        if (!passengerData.passengers?.length) {
            return Response.json(
                { success: false, message: "Passenger details are missing." },
                { status: 400 }
            );
        }

        const requestReference = `FR-${Date.now().toString().slice(-8)}`;
        const createdAt = new Date().toISOString();

        const passengers = passengerData.passengers;
        const contact = passengerData.contact;

        const passengerNames = passengers.map((passenger, index) => {
            const name = [
                passenger.firstName,
                passenger.lastName,
            ].filter(Boolean).join(" ");

            return name || `Passenger ${index + 1}`;
        });

        const passengerHtml = passengers.map((passenger, index) => `
            <tr>
                <td style="padding:10px;border-bottom:1px solid #e5e7eb;">
                    ${escapeHtml(index + 1)}
                </td>
                <td style="padding:10px;border-bottom:1px solid #e5e7eb;">
                    ${escapeHtml(
                        [passenger.firstName, passenger.lastName]
                            .filter(Boolean)
                            .join(" ") || `Passenger ${index + 1}`
                    )}
                </td>
                <td style="padding:10px;border-bottom:1px solid #e5e7eb;">
                    ${escapeHtml(passenger.type || "Passenger")}
                </td>
            </tr>
        `).join("");

        const flightDetails = [
            ...collectDetails(body.flightSearchData || {}, "Search"),
            ...collectDetails(body.selectedFlightOffer || {}, "Selected Flight"),
        ];

        const sharedDetails = `
            <div style="background:#f0fdfa;border:1px solid #ccfbf1;border-radius:8px;padding:16px;margin-bottom:22px;">
                <p style="margin:0;color:#64748b;font-size:12px;">Booking request reference</p>
                <h2 style="margin:5px 0 0;color:#005049;font-size:22px;">
                    ${escapeHtml(requestReference)}
                </h2>
            </div>

            <h3 style="color:#0f172a;">Contact information</h3>
            <p>
                <strong>Email:</strong> ${escapeHtml(customerEmail)}<br/>
                <strong>Phone:</strong> ${escapeHtml(
                    `${contact?.countryCode || ""} ${contact?.phone || ""}`.trim() || "Not provided"
                )}
            </p>

            <h3 style="color:#0f172a;">Passengers (${passengers.length})</h3>
            <table style="width:100%;border-collapse:collapse;font-size:14px;">
                <thead>
                    <tr style="background:#f8fafc;text-align:left;">
                        <th style="padding:10px;">#</th>
                        <th style="padding:10px;">Name</th>
                        <th style="padding:10px;">Type</th>
                    </tr>
                </thead>
                <tbody>${passengerHtml}</tbody>
            </table>

            ${passengerData.specialRequests ? `
                <h3 style="color:#0f172a;">Special requests</h3>
                <p>${escapeHtml(passengerData.specialRequests)}</p>
            ` : ""}

            <h3 style="color:#0f172a;">Flight information</h3>
            ${detailsTable(flightDetails)}

            <p style="margin-top:22px;color:#64748b;font-size:12px;">
                Request submitted: ${escapeHtml(new Date(createdAt).toLocaleString("en-US", {
                    dateStyle: "medium",
                    timeStyle: "short",
                    timeZone: "UTC",
                }))} UTC
            </p>
        `;

        const adminEmailResult = await resend.emails.send({
            from,
            to: adminEmail,
            replyTo: customerEmail,
            subject: `New Booking Request - ${requestReference}`,
            html: emailLayout(`
                <h2 style="color:#0f172a;">New booking request received</h2>
                <p>A customer has submitted a new flight booking request.</p>
                ${sharedDetails}
                <div style="margin-top:22px;padding:14px;background:#f8fafc;border-radius:8px;">
                    <strong>Action required:</strong>
                    Review availability and confirm the complete fare with the customer before collecting payment.
                </div>
            `),
        });

        if (adminEmailResult.error) {
            throw new Error(adminEmailResult.error.message);
        }

        const customerEmailResult = await resend.emails.send({
            from,
            to: customerEmail,
            subject: `We received your booking request - ${requestReference}`,
            html: emailLayout(`
                <h2 style="color:#0f172a;">Your booking request has been received</h2>
                <p>Hello ${escapeHtml(passengerNames[0])},</p>
                <p>
                    Thank you for choosing FlightBooking. We have successfully received your flight booking request.
                    Our travel team will review availability and contact you with the confirmed itinerary and complete price.
                </p>

                <div style="background:#f0fdfa;border:1px solid #ccfbf1;border-radius:8px;padding:16px;margin:20px 0;">
                    <p style="margin:0;color:#64748b;font-size:12px;">Your request reference</p>
                    <h2 style="margin:5px 0 0;color:#005049;font-size:22px;">
                        ${escapeHtml(requestReference)}
                    </h2>
                </div>

                <p>
                    <strong>Current status:</strong> Request Processing<br/>
                    <strong>Payment status:</strong> Not Collected
                </p>

                <p>
                    No payment has been taken. Please wait for our travel team to confirm the fare and contact you
                    before proceeding with payment.
                </p>

                <h3 style="color:#0f172a;">Your submitted details</h3>
                ${sharedDetails}

                <p style="margin-top:24px;">
                    Thank you,<br/>
                    <strong>FlightBooking Support Team</strong>
                </p>
            `),
        });

        if (customerEmailResult.error) {
            throw new Error(customerEmailResult.error.message);
        }

        return Response.json({
            success: true,
            requestReference,
            createdAt,
            adminEmailId: adminEmailResult.data?.id,
            customerEmailId: customerEmailResult.data?.id,
        });
    } catch (error) {
        console.error("Booking email error:", error);

        return Response.json(
            {
                success: false,
                message: error instanceof Error
                    ? error.message
                    : "Unable to send booking emails.",
            },
            { status: 500 }
        );
    }
}
