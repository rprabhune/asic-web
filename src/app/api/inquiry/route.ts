import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, country, inquiryType, volume, incoterm, notes, hp_fax } = body;

    // Honeypot spam trap
    if (hp_fax) {
      return NextResponse.json({ success: true, message: "Inquiry received." }, { status: 200 });
    }

    // Basic Validation
    if (!name || !email || !phone || !company || !country) {
      return NextResponse.json(
        { success: false, message: "Please fill in all mandatory fields (Name, Corporate Email, Phone, Company, Destination Country)." },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid corporate email address." },
        { status: 400 }
      );
    }

    // Generate commercial inquiry reference per document guidelines (Series 501 - Budha 5)
    const randomSuffix = Math.floor(100 + Math.random() * 900);
    const referenceId = `ATL/QT/501-${randomSuffix}`;

    // Structure the inquiry payload
    const timestamp = new Date().toISOString();
    const inquiryRecord = {
      referenceId,
      timestamp,
      name,
      email,
      phone,
      company,
      country,
      inquiryType,
      volume,
      incoterm,
      notes: notes || "N/A",
    };

    // Log the structured trade inquiry for operational dispatch
    console.log("=== NEW B2B TRADE INQUIRY ===", JSON.stringify(inquiryRecord, null, 2));

    // Optional environment hook for forwarding via webhook or email provider (e.g. Resend, Sendgrid, or n8n)
    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(inquiryRecord),
        });
      } catch (webhookErr) {
        console.error("Webhook forwarding error (non-fatal):", webhookErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        referenceId,
        message: "Your inquiry has been successfully lodged with ASIC Tradelink Trade Desk.",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Inquiry handler error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error while logging trade inquiry. Please email enquiry@asicindia.com directly." },
      { status: 500 }
    );
  }
}
