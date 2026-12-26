// Shared IRS and Code sources for the deeper chapter readings.
export const common = {
  p1345: ['Publication 1345 · Authorized IRS E-File Providers', 'https://www.irs.gov/pub/irs-pdf/p1345.pdf'],
  p3112: ['Publication 3112 · IRS E-File Application and Participation', 'https://www.irs.gov/pub/irs-pdf/p3112.pdf'],
  rp2334: ['Rev. Proc. 2023-34 · Returns Filed in 2025', 'https://www.irs.gov/irb/2023-48_IRB'],
  rp2440: ['Rev. Proc. 2024-40 · Returns Filed in 2026', 'https://www.irs.gov/pub/irs-drop/rp-24-40.pdf'],
  s6695: ['26 U.S.C. §6695 · Preparer Penalties', 'https://www.law.cornell.edu/uscode/text/26/6695'],
}
export const code = (n, title) => ['26 U.S.C. §' + n + ' · ' + title, 'https://www.law.cornell.edu/uscode/text/26/' + n]
