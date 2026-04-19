interface SanityAssetRef {
  asset?: {
    _ref?: string;
  };
}

export function urlFor(source?: SanityAssetRef, width = 1200) {
  const ref = source?.asset?._ref;
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

  if (!ref || !projectId) {
    return "/placeholder.svg";
  }

  const [, id, dimensions, format] = ref.split("-");
  const [w, h] = dimensions.split("x");
  const safeWidth = Math.min(Number(w), width);

  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${id}-${dimensions}.${format}?w=${safeWidth}&auto=format`;
}
