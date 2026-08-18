export interface Student {
  id: number;
  name: string;
  age: number;
  grade: number;
  status: 'Passed' | 'Failed';
}

/**
 * Returns a detailed performance label based on the grade,
 * per spec item #9:
 * 95+  -> Excellent
 * 80-94 -> Very Good
 * 65-79 -> Good
 * 50-64 -> Pass
 * <50   -> Failed
 */
export function getPerformanceLabel(grade: number): string {
  if (grade >= 95) return 'Excellent';
  if (grade >= 80) return 'Very Good';
  if (grade >= 65) return 'Good';
  if (grade >= 50) return 'Pass';
  return 'Failed';
}

/** Basic Passed/Failed status per spec item #2/#5 (grade >= 50 => Passed). */
export function getStatus(grade: number): 'Passed' | 'Failed' {
  return grade >= 50 ? 'Passed' : 'Failed';
}
