import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, attending, guests, what, meal } = req.body;

  // Validation
  if (!name || typeof name !== "string" || name.trim().length === 0) {
    return res.status(400).json({ error: "Name is required" });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Valid email is required" });
  }

  // Sanitise inputs (strip HTML tags)
  const safe = (v) => (typeof v === "string" ? v.replace(/[<>]/g, "") : "");

  const entry = {
    name: safe(name).trim(),
    email: safe(email).trim(),
    attending: attending === "yes" ? "yes" : "no",
    guests: safe(guests),
    what: safe(what),
    meal: safe(meal),
  };

  const { error } = await supabase.from("rsvp").insert([entry]);

  if (error) {
    console.error("[RSVP DB error]", error.message);
    return res.status(500).json({ error: "Failed to save RSVP. Please try again." });
  }

  return res.status(200).json({ message: "RSVP received" });
}
