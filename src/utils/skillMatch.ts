export function calculateMatchScore(candidateSkills: string[], requiredSkills: string[]): number {
  if (!requiredSkills.length) return 100
  const normalizedCandidate = new Set(candidateSkills.map((s) => s.trim().toLowerCase()).filter(Boolean))
  const normalizedRequired = requiredSkills.map((s) => s.trim().toLowerCase()).filter(Boolean)
  const matchedCount = normalizedRequired.reduce((acc, r) => acc + (normalizedCandidate.has(r) ? 1 : 0), 0)
  return Math.round((matchedCount / normalizedRequired.length) * 100)
}

export function highlightMatchedSkills(candidateSkills: string[], requiredSkills: string[]): { skill: string; matched: boolean }[] {
  const normalizedCandidate = new Set(candidateSkills.map((s) => s.trim().toLowerCase()).filter(Boolean))
  return requiredSkills.map((skill) => ({ skill, matched: normalizedCandidate.has(skill.trim().toLowerCase()) }))
}


