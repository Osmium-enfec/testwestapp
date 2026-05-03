export const seededNumber = (seed: string, min = 0, max = 100) => {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }
  const normalized = Math.abs(hash % 10000) / 10000;
  return Math.floor(normalized * (max - min + 1)) + min;
};
