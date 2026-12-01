/* The open positions exactly as the careers site lists them (hx-careers-index.vercel.app, "Archive of
   openings"): title, level and its filter, location, and the role's application form on Recruit CRM
   (the "Apply now" target of each humanx.io/job-roles page, so applicants skip that step). The Gene's
   matched roles are no longer shown on the page. Each
   role carries one of the studio's own photographs from humanx.io (the team at work), shown on hover. */

export const OPENINGS = [
  { name: 'Product Designer', level: 'Mid', f: 'mid', location: 'Mumbai', url: 'https://recruitcrm.io/apply/17283921567990068169CeZ', img: `/careers-ref/roles/team-conference.webp` },
  { name: 'Product Design Intern', level: 'Intern', f: 'intern', location: 'Mumbai', url: 'https://recruitcrm.io/apply/17301815425210068169ldp', img: `/careers-ref/roles/office.webp` },
  { name: 'Business Development Lead', level: 'Lead', f: 'lead', location: 'Mumbai', url: 'https://recruitcrm.io/apply/17957617681700068169QEL', img: `/careers-ref/roles/team-wooden-table.webp` },
]

/* the archive's filters, as the site labels them */
export const FILTERS = [
  ['all', 'All'],
  ['senior', 'Senior'],
  ['lead', 'Lead'],
  ['mid', 'Mid'],
  ['intern', 'Intern'],
] as const
