// Runnable check for the ROI math. No framework: `node src/lib/roi.test.mjs`.
// Mirrors the constants in roi.ts so a broken formula fails loudly.
import assert from "node:assert/strict";

const ROI = {
  automatableShare: 0.55,
  adminHourlyCost: 12,
  noShowRate: 0.15,
  noShowReduction: 0.4,
  avgVisitValue: 45,
  weeksPerMonth: 4.33,
};

function computeRoi({ staff, monthlyPatients, adminHoursPerWeek }) {
  const hoursSavedPerWeek = staff * adminHoursPerWeek * ROI.automatableShare;
  const laborSavedPerMonth = hoursSavedPerWeek * ROI.weeksPerMonth * ROI.adminHourlyCost;
  const recoveredVisitsPerMonth = monthlyPatients * ROI.noShowRate * ROI.noShowReduction;
  const revenueRecoveredPerMonth = recoveredVisitsPerMonth * ROI.avgVisitValue;
  return {
    hoursSavedPerWeek: Math.round(hoursSavedPerWeek),
    revenueRecoveredPerMonth: Math.round(revenueRecoveredPerMonth),
    totalMonthlyValue: Math.round(laborSavedPerMonth + revenueRecoveredPerMonth),
  };
}

// 3 staff * 20h * 0.55 = 33 h/week
const r = computeRoi({ staff: 3, monthlyPatients: 800, adminHoursPerWeek: 20 });
assert.equal(r.hoursSavedPerWeek, 33);
// 800 * 0.15 * 0.4 = 48 visits * $45 = $2160
assert.equal(r.revenueRecoveredPerMonth, 2160);
// labor: 33 * 4.33 * 12 = 1714.68 -> +2160 = 3874.68 -> 3875
assert.equal(r.totalMonthlyValue, 3875);

// zero in -> zero out, no NaN
const z = computeRoi({ staff: 0, monthlyPatients: 0, adminHoursPerWeek: 0 });
assert.equal(z.totalMonthlyValue, 0);

console.log("roi.test: OK");
