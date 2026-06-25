export function calculateAttendancePercentage(records = []) {
  if (!records.length) return 0;
  const present = records.filter((item) => item.status === "present").length;
  return Math.round((present / records.length) * 100);
}

export function attendanceTone(percentage) {
  if (percentage < 75) return "danger";
  if (percentage < 85) return "warning";
  return "success";
}
