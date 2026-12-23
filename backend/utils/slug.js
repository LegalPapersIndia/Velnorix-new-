export const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Model ke andar unique slug banata hai (same naam ho to -2, -3 jodta hai)
export const makeUniqueSlug = async (Model, text, excludeId = null, fallback = "item") => {
  const base = slugify(text) || fallback;
  let slug = base;
  let count = 1;

  while (
    await Model.findOne({
      slug,
      ...(excludeId ? { _id: { $ne: excludeId } } : {}),
    })
  ) {
    count += 1;
    slug = `${base}-${count}`;
  }
  return slug;
};