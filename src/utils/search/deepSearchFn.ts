
export const deepSearch = (
  obj: any,
  query: string,
  keys?: (string | number | symbol)[],
): boolean => {
  const q = query.toLowerCase();

  if (typeof obj === "string" || typeof obj === "number") {
    return obj.toString().toLowerCase().includes(q);
  }

  if (Array.isArray(obj)) {
    return obj.some((item) => deepSearch(item, q, keys));
  }

  if (typeof obj === "object" && obj !== null) {
    return Object.entries(obj).some(([key, value]) => {
      if (keys && !keys.includes(key)) return false;
      return deepSearch(value, q, keys);
    });
  }

  return false;
};
