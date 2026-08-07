export const normalizeFeedDate = (date: string | Date | null): Date | null => {
  if (!date) return null;

  const parsedDate = date instanceof Date ? date : new Date(date);
  return isNaN(parsedDate.getTime()) ? null : parsedDate;
};
