/*
  src/Asset/ ki saari images auto-load hoti hain.
  getAsset("about-office") -> image ka URL (ya null agar image nahi mili)
*/
const assets = import.meta.glob("../Asset/*.{jpg,jpeg,png,webp}", {
  eager: true,
  import: "default",
});

export const getAsset = (name) => {
  const key = Object.keys(assets).find((k) => k.includes(`/${name}.`));
  return key ? assets[key] : null;
};