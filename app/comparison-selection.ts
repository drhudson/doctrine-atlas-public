export const MIN_COMPARISON_COLUMNS = 2;
export const MAX_COMPARISON_COLUMNS = 4;

export function initialComparisonSelection(
  denominationIds: string[],
): string[] {
  return denominationIds.slice(0, MAX_COMPARISON_COLUMNS);
}

export function toggleComparisonSelection(
  selectedIds: string[],
  denominationId: string,
): string[] {
  if (selectedIds.includes(denominationId)) {
    return selectedIds.length > MIN_COMPARISON_COLUMNS
      ? selectedIds.filter((id) => id !== denominationId)
      : selectedIds;
  }

  return selectedIds.length < MAX_COMPARISON_COLUMNS
    ? [...selectedIds, denominationId]
    : selectedIds;
}
