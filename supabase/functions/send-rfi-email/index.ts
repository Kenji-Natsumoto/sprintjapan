import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const ALLOWED_ORIGINS = [
  "https://sprintjapan.net",
  "https://www.sprintjapan.net",
  "http://localhost:5173",
  "http://localhost:8080",
];

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

// HTML encode to prevent injection
function htmlEncode(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Validation helpers
function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 255;
}

function isValidString(str: unknown, maxLength: number): boolean {
  return typeof str === "string" && str.trim().length > 0 && str.length <= maxLength;
}

function isValidInterests(interests: unknown): interests is string[] {
  // /rfi は経営ラボ専用。画面は常に ['AIネイティブ経営ラボ'] を送る（空配列も通す）。
  const allowedInterests = ["AIネイティブ経営ラボ", "AIネイティブ経営塾"];
  return Array.isArray(interests) && interests.every(i => allowedInterests.includes(i));
}

type RequestType = "consult" | "whitepaper";

function isValidRequestType(v: unknown): v is RequestType {
  return v === "consult" || v === "whitepaper";
}

// source は英数字・_・- だけ、40文字まで。合わなければ空文字。
function sanitizeSource(v: unknown): string {
  return typeof v === "string" && /^[A-Za-z0-9_-]{0,40}$/.test(v) ? v : "";
}

interface RFIEmailRequest {
  company: string;
  department: string;
  name: string;
  email: string;
  interests: string[];
  message: string;
  requestType?: RequestType;
  source?: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  // Origin validation
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const isAllowedOrigin = origin && ALLOWED_ORIGINS.some(allowed => origin.startsWith(allowed));
  const isAllowedReferer = referer && ALLOWED_ORIGINS.some(allowed => referer.startsWith(allowed));
  
  if (!isAllowedOrigin && !isAllowedReferer) {
    console.warn("Blocked request from unauthorized origin:", { origin, referer });
    return new Response(JSON.stringify({ error: "Unauthorized" }), {
      status: 403,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }

  try {
    const body = await req.json();
    const { company, department, name, email, interests, message } = body as RFIEmailRequest;
    const rawRequestType = (body as RFIEmailRequest).requestType;
    const requestType: RequestType = rawRequestType === undefined || rawRequestType === null ? "consult" : rawRequestType;
    const source = sanitizeSource((body as RFIEmailRequest).source);

    // Input validation
    if (!isValidString(company, 100)) {
      return new Response(JSON.stringify({ error: "Invalid company name" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    if (!isValidString(department, 100)) {
      return new Response(JSON.stringify({ error: "Invalid department" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    if (!isValidString(name, 100)) {
      return new Response(JSON.stringify({ error: "Invalid name" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    if (!isValidEmail(email)) {
      return new Response(JSON.stringify({ error: "Invalid email" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    if (!isValidInterests(interests)) {
      return new Response(JSON.stringify({ error: "Invalid interests" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    if (!isValidRequestType(requestType)) {
      return new Response(JSON.stringify({ error: "Invalid requestType" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }
    if (message && typeof message === "string" && message.length > 2000) {
      return new Response(JSON.stringify({ error: "Message too long" }), {
        status: 400,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      });
    }

    // HTML encode all user input
    const safeCompany = htmlEncode(company.trim());
    const safeDepartment = htmlEncode(department.trim());
    const safeName = htmlEncode(name.trim());
    const safeEmail = htmlEncode(email.trim());
    const isWhitepaper = requestType === "whitepaper";
    const requestLabel = isWhitepaper ? "ホワイトペーパー" : "ご相談";
    const safeSource = htmlEncode(source);
    const safeMessage = message ? htmlEncode(message.trim()).replace(/\n/g, '<br>') : '';

    console.log("Sending RFI email to:", email);

    const userEmailResponse = await resend.emails.send({
      from: "Sprint Japan <noreply@sprintjapan.net>",
      to: [email.trim()],
      subject: "【AIネイティブ経営ラボ】お問い合わせを受け付けました - SPRINT Japan",
      html: `
        <h2>${safeName}様</h2>
        <p>この度は、AIネイティブ経営ラボにお問い合わせいただき、誠にありがとうございます。</p>
        <p>以下の内容で受け付けました。</p>
        
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
        
        <p><strong>ご登録内容</strong></p>
        <p><strong>会社名：</strong>${safeCompany}</p>
        <p><strong>部署・役職：</strong>${safeDepartment}</p>
        <p><strong>お名前：</strong>${safeName}</p>
        <p><strong>メールアドレス：</strong>${safeEmail}</p>
        <p><strong>ご希望：</strong>${requestLabel}</p>
        ${safeMessage ? `<p><strong>メッセージ：</strong></p><p>${safeMessage}</p>` : ''}
        
        <hr style="margin: 20px 0; border: none; border-top: 1px solid #eee;" />
        
        <p>担当者より1営業日以内にご連絡いたします。</p>
        ${isWhitepaper ? `<p>ホワイトペーパーは、準備ができしだい担当者よりお送りします。</p>` : ''}
        
        <p style="margin-top: 30px;">
          スプリントジャパン株式会社<br>
          https://sprintjapan.net
        </p>
      `,
    });

    console.log("User email sent successfully:", userEmailResponse);

    const adminEmailResponse = await resend.emails.send({
      from: "Sprint Japan <noreply@sprintjapan.net>",
      to: ["kn@sprintjapan.net"],
      subject: `【経営ラボ・${isWhitepaper ? "WP請求" : "ご相談"}】${safeCompany} - ${safeName}様`,
      html: `
        <h2>AIネイティブ経営ラボのお問い合わせが届きました</h2>
        <p><strong>ご希望：</strong>${requestLabel}</p>
        <p><strong>会社名：</strong>${safeCompany}</p>
        <p><strong>部署・役職：</strong>${safeDepartment}</p>
        <p><strong>お名前：</strong>${safeName}</p>
        <p><strong>メールアドレス：</strong>${safeEmail}</p>
        <p><strong>source：</strong>${safeSource || "（なし）"}</p>
        ${safeMessage ? `<p><strong>メッセージ：</strong></p><p>${safeMessage}</p>` : ''}
      `,
    });

    console.log("Admin notification email sent successfully:", adminEmailResponse);

    return new Response(JSON.stringify({ 
      success: true,
      message: "Emails sent successfully" 
    }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-rfi-email function:", error);
    return new Response(
      JSON.stringify({ success: false, error: "Failed to send email" }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
