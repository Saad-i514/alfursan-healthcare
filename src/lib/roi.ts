// Transparent, client-side ROI math. No hidden magic — every constant is stated.
// Assumption model (deliberately conservative, labeled as an estimate in the UI):
//   - A share of admin hours is automatable.
//   - Each recovered no-show is worth an average visit value.

export const ROI = {
  automatableShare: 0.55, // ~55% of routine admin work is automatable
  adminHourlyCost: 12, // USD, blended front-desk/admin loaded cost
  noShowRate: 0.15, // typical baseline no-show rate
  noShowReduction: 0.4, // automation recovers ~40% of no-shows
  avgVisitValue: 45, // USD, average recovered-visit value
  weeksPerMonth: 4.33,
} as const;

export interface RoiInputs {
  staff: number; // admin/front-desk headcount
  monthlyPatients: number;
  adminHoursPerWeek: number; // admin hours per staff member per week
}

export interface RoiResult {
  hoursSavedPerWeek: number;
  laborSavedPerMonth: number;
  recoveredVisitsPerMonth: number;
  revenueRecoveredPerMonth: number;
  totalMonthlyValue: number;
}

export function computeRoi({ staff, monthlyPatients, adminHoursPerWeek }: RoiInputs): RoiResult {
  const s = Math.max(0, staff);
  const p = Math.max(0, monthlyPatients);
  const h = Math.max(0, adminHoursPerWeek);

  const hoursSavedPerWeek = s * h * ROI.automatableShare;
  const laborSavedPerMonth = hoursSavedPerWeek * ROI.weeksPerMonth * ROI.adminHourlyCost;

  const recoveredVisitsPerMonth = p * ROI.noShowRate * ROI.noShowReduction;
  const revenueRecoveredPerMonth = recoveredVisitsPerMonth * ROI.avgVisitValue;

  return {
    hoursSavedPerWeek: Math.round(hoursSavedPerWeek),
    laborSavedPerMonth: Math.round(laborSavedPerMonth),
    recoveredVisitsPerMonth: Math.round(recoveredVisitsPerMonth),
    revenueRecoveredPerMonth: Math.round(revenueRecoveredPerMonth),
    totalMonthlyValue: Math.round(laborSavedPerMonth + revenueRecoveredPerMonth),
  };
}
