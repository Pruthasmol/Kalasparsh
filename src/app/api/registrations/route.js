import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getServerSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      eventId,
      eventTitle,
      studentName,
      collegeEmail,
      phone,
      department,
      yearOfStudy,
      notes,
      paymentRequired,
    } = body || {};

    if (!eventId || !studentName || !collegeEmail || !department) {
      return NextResponse.json(
        { ok: false, error: "Please fill in all required registration fields." },
        { status: 400 }
      );
    }

    const supabase = getServerSupabase();
    if (!supabase) {
      return NextResponse.json(
        {
          ok: false,
          mode: "preview_unconfigured",
          persisted: false,
          error:
            "Supabase is not configured yet. Registration details were validated in preview mode but not saved to a database.",
        },
        { status: 503 }
      );
    }

    const { data, error } = await supabase
      .from("event_registrations")
      .insert([
        {
          event_id: eventId,
          event_title: eventTitle || eventId,
          student_name: studentName.trim(),
          college_email: collegeEmail.trim(),
          phone: phone ? String(phone).trim() : null,
          department: department.trim(),
          year_of_study: yearOfStudy ? String(yearOfStudy).trim() : null,
          notes: notes ? String(notes).trim() : null,
          payment_required: Boolean(paymentRequired),
          payment_status: paymentRequired ? "pending_gateway" : "not_required",
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { ok: false, persisted: false, error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      persisted: true,
      registration: data,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, persisted: false, error: err?.message || "Server error" },
      { status: 500 }
    );
  }
}
