export const normalizeFeedDate = (date: string | Date | null): Date | null => {
  if (!date) return null;
  if (date instanceof Date) return date;
  return new Date(date);
};
