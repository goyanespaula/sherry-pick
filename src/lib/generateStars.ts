type Star = {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
  type: "sparkle" | "dot";
};

export function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    top: (((i * 37 + 11) * 1731) % 10000) / 100,
    left: (((i * 53 + 7) * 2391) % 10000) / 100,
    size: 1 + (i % 3), // between 1 and 4
    delay: Math.random() * 3, // animation delay
    duration: Math.random() * 2 + 2, // 2s to 4s
    type: i % 8 === 0 ? "sparkle" : "dot",
  }));
}
