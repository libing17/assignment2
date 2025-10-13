export type ProgramType = 'engineering' | 'arts' | 'science' | 'business' | 'other';

export function calculatePremium(params: {
  gpa: number;
  attendance: number;
  programType: ProgramType;
  courseDifficulty?: 'low' | 'medium' | 'high';
}) {
  const basePremium = 5000;
  const gpaComponent = (4.0 - params.gpa) * 0.5;
  const attendanceComponent = (100 - params.attendance) * 0.02;
  const difficultyFactor = params.courseDifficulty === 'high' ? 0.1 : params.courseDifficulty === 'medium' ? 0.05 : 0;

  const multiplier = gpaComponent + attendanceComponent + difficultyFactor;
  const finalPremium = Math.round(basePremium + basePremium * multiplier);
  const coverage = Math.round(finalPremium * 2);

  return { basePremium, multiplier, finalPremium, coverage };
}
