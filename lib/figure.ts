/** Pulls the headline number out of a content title, e.g. "$100m+" or "30x+". */
export function headlineFigure(title: string): string | null {
  return title.match(/\$?\d[\d,.]*[a-z%]*\+/i)?.[0] ?? null;
}
