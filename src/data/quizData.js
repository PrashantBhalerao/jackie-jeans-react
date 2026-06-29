export const HEIGHTS = [
  "4'10\"","4'11\"","5'0\"","5'1\"","5'2\"","5'3\"","5'4\"",
  "5'5\"","5'6\"","5'7\"","5'8\"","5'9\"","5'10\"","5'11\"",
  "6'0\"","6'1\"","6'2\""
];

export const WAISTS = Array.from({ length: 29 }, (_, i) => `${24 + i}"`);
export const HIPS = Array.from({ length: 29 }, (_, i) => `${32 + i}"`);

export const BRANDS = [
  "Levi's", "Wrangler", "Gap", "H&M", "Zara", "Mango",
  "American Eagle", "Hollister", "Calvin Klein", "Tommy Hilfiger",
  "Uniqlo", "Only", "Vero Moda", "Pepe Jeans", "Diesel",
  "True Religion", "7 For All Mankind", "J.Crew", "Banana Republic", "Old Navy"
];

export const JEAN_SIZES = [
  "XS (24-25)", "S (26-27)", "M (28-29)", "L (30-31)", "XL (32-33)",
  "XXL (34-36)", "24", "25", "26", "27", "28", "29", "30",
  "31", "32", "33", "34", "36", "38", "40"
];

export const WAIST_FIT_OPTIONS = [
  { val: "snug", label: "Snug", desc: "Sits close — no gaps, clean silhouette" },
  { val: "slightly_relaxed", label: "Slightly Relaxed", desc: "A little breathing room, still polished" },
  { val: "relaxed", label: "Relaxed", desc: "Comfortable and easy all day" },
];

export const RISE_OPTIONS = [
  { val: "high", label: "High Rise", desc: "At or above the belly button" },
  { val: "mid", label: "Mid Rise", desc: "Between hip and navel — classic fit" },
  { val: "low", label: "Low Rise", desc: "Sits below the hip, casual feel" },
];

export const THIGH_OPTIONS = [
  { val: "fitted", label: "Fitted", desc: "Close and streamlined" },
  { val: "relaxed", label: "Relaxed", desc: "Easy movement, not baggy" },
  { val: "loose", label: "Loose", desc: "Plenty of room throughout" },
];

export const FRUSTRATION_OPTIONS = [
  { val: "waist_gap", label: "Waist Gap", desc: "Waistband gapes at the back" },
  { val: "hip_tightness", label: "Hip Tightness", desc: "Too tight across the hips" },
  { val: "wrong_length", label: "Wrong Length", desc: "Always too long or too short" },
  { val: "thigh_fit", label: "Thigh Fit", desc: "Too tight or too baggy in thighs" },
  { val: "rise", label: "Rise Issues", desc: "The rise never feels quite right" },
  { val: "other", label: "Other", desc: "Something else entirely" },
];

export const TOTAL_STEPS = 10;
