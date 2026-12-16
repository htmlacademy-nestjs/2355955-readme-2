export function normalizeTags(
  tags?: string | string[],
): string[] | undefined {
  if (tags === undefined || tags === null || tags === '') {
    return undefined;
  }

  const list = Array.isArray(tags) ? tags : [tags];

  return [...new Set(list.map((tag) => tag.toLowerCase()))];
}
