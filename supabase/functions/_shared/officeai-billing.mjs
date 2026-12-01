// Amounts are integer EUR cents; VAT is calculated separately.
export function initialBilling(setupCents, monthlyCents, madridDate) {
  if (![setupCents,monthlyCents].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000000)) throw new Error("Invalid amount");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(madridDate)) throw new Error("Invalid date");
  const [y,m,d]=madridDate.split("-").map(Number);
  if(y<2000||y>9998||m<1||m>12) throw new Error("Invalid date");
  const days=new Date(Date.UTC(y,m,0)).getUTCDate();
  if(d<1||d>days) throw new Error("Invalid date");
  const firstMonthCents=Math.floor((2*monthlyCents*(days-d+1)+days)/(2*days));
  const nextMonth=m===12?1:m+1;
  return {setupCents,firstMonthCents,totalCents:setupCents+firstMonthCents,nextBillingDate:`${m===12?y+1:y}-${String(nextMonth).padStart(2,"0")}-01`};
}
