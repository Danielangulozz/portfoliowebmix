export const ROLE_IDS = [
  'producer',
  'mix_engineer',
  'mastering_engineer',
  'recording_engineer',
  'arranger',
  'composer',
  'beatmaker',
] as const;

export type RoleId = (typeof ROLE_IDS)[number];

// Los primeros proyectos guardaron los roles como texto libre en español.
const LEGACY_ROLES: Record<string, RoleId> = {
  'producción': 'producer',
  'mezcla': 'mix_engineer',
  'mastering': 'mastering_engineer',
  'grabación': 'recording_engineer',
};

/** Convierte "Mezcla,mix_engineer,producer" en ['mix_engineer', 'producer'], sin repetidos. */
export function parseRoles(role: string | null | undefined): string[] {
  const roles = (role ?? '')
    .split(',')
    .map((r) => r.trim())
    .filter(Boolean)
    .map((r) => LEGACY_ROLES[r.toLowerCase()] ?? r);
  return Array.from(new Set(roles));
}

export function roleLabel(role: string, labels: Record<RoleId, string>): string {
  return labels[role as RoleId] ?? role;
}
