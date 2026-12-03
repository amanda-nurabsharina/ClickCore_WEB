export interface CmsSection {
  id: number;
  section_code: string;
  section_type: string;
  title: string;
  description?: string;
  payload: Record<string, unknown>;
  sort_order: number;
  is_published: boolean;
}

export function sortPublishedSections(sections: CmsSection[]): CmsSection[] {
  return sections
    .filter((s) => s.is_published)
    .sort((a, b) => a.sort_order - b.sort_order);
}
