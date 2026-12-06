export type SocialReview = { author: string; rating: number; text: string; when?: string };
export type GoogleSummary = { rating: number; count: number; url: string; reviews: SocialReview[] };
export type InstaPost = { id: string; image: string; caption: string; url: string };

/** Google Business reviews via the Places API (New). Cached for 24 h. */
export async function getGoogleReviews(): Promise<GoogleSummary | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const place = process.env.GOOGLE_PLACE_ID;
  if (!key || !place) return null;
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(place)}`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews" },
      next: { revalidate: 86_400 },
    });
    if (!res.ok) throw new Error(`Places API ${res.status}`);
    const d = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: { rating?: number; text?: { text?: string }; authorAttribution?: { displayName?: string }; relativePublishTimeDescription?: string }[];
    };
    return {
      rating: d.rating ?? 0,
      count: d.userRatingCount ?? 0,
      url: d.googleMapsUri ?? "https://maps.google.com",
      reviews: (d.reviews ?? [])
        .filter((r) => r.text?.text)
        .slice(0, 5)
        .map((r) => ({ author: r.authorAttribution?.displayName ?? "Google user", rating: r.rating ?? 5, text: r.text!.text!, when: r.relativePublishTimeDescription })),
    };
  } catch (err) {
    console.error("[google-reviews]", err);
    return null;
  }
}

/** Latest Instagram posts via the Instagram Graph API. Cached for 1 h. */
export async function getInstagramPosts(limit = 8): Promise<InstaPost[]> {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return [];
  try {
    const url = `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink&limit=${limit}&access_token=${encodeURIComponent(token)}`;
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`Instagram ${res.status}`);
    const d = (await res.json()) as { data?: { id: string; caption?: string; media_type: string; media_url?: string; thumbnail_url?: string; permalink: string }[] };
    return (d.data ?? [])
      .map((m) => ({ id: m.id, image: (m.media_type === "VIDEO" ? m.thumbnail_url : m.media_url) ?? "", caption: (m.caption ?? "").slice(0, 140), url: m.permalink }))
      .filter((m) => m.image);
  } catch (err) {
    console.error("[instagram]", err);
    return [];
  }
}
