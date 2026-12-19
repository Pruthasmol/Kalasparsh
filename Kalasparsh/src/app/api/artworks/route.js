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
    const formData = await request.formData();
    const studentName = String(formData.get("studentName") || "").trim();
    const collegeEmail = String(formData.get("collegeEmail") || "").trim();
    const department = String(formData.get("department") || "").trim();
    const artworkTitle = String(formData.get("artworkTitle") || "").trim();
    const artworkDescription = String(
      formData.get("artworkDescription") || ""
    ).trim();
    const category = String(formData.get("category") || "").trim();
    const file = formData.get("artworkFile");

    if (
      !studentName ||
      !collegeEmail ||
      !department ||
      !artworkTitle ||
      !artworkDescription ||
      !category
    ) {
      return NextResponse.json(
        { ok: false, error: "Please complete all required fields." },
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
            "Supabase is not configured yet. Your artwork preview was validated locally, but not permanently stored.",
        },
        { status: 503 }
      );
    }

    let imagePath = null;
    let imageUrl = null;

    if (file && typeof file.arrayBuffer === "function" && file.size > 0) {
      const safeName = (file.name || "artwork.png").replace(
        /[^a-zA-Z0-9._-]/g,
        "_"
      );
      const storagePath = `submissions/${Date.now()}-${safeName}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      const { error: uploadError } = await supabase.storage
        .from("artworks")
        .upload(storagePath, buffer, {
          contentType: file.type || "image/png",
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          {
            ok: false,
            persisted: false,
            error: `Supabase Storage upload failed: ${uploadError.message}`,
          },
          { status: 500 }
        );
      }

      imagePath = storagePath;
      const { data: publicData } = supabase.storage
        .from("artworks")
        .getPublicUrl(storagePath);
      imageUrl = publicData?.publicUrl || null;
    }

    const { data, error: insertError } = await supabase
      .from("artwork_submissions")
      .insert([
        {
          student_name: studentName,
          college_email: collegeEmail,
          department,
          artwork_title: artworkTitle,
          artwork_description: artworkDescription,
          category,
          image_path: imagePath,
          image_url: imageUrl,
        },
      ])
      .select()
      .single();

    if (insertError) {
      return NextResponse.json(
        {
          ok: false,
          persisted: false,
          error: `Database insert failed: ${insertError.message}`,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      persisted: true,
      submission: data,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, persisted: false, error: err?.message || "Server error" },
      { status: 500 }
    );
  }
}
