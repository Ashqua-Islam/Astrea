# Astrea
Astrea is an hybrid AI - powered emergency survival assistant. Instead of overwhelming users with articles ,it understand their current situations and provides immediate, step by step guidance. someone is trapped in a flood, responding to a fire, helping an injured person, Astrea delivers the right action ,even without an internet connection.

# Astrea Command

Build "ASTREA Command Center" — a real-time disaster-response dashboard for district disaster-management officers, NDRF/SDRF teams, and volunteer coordinators. This is a web app only (no citizen/mobile app). Support both English and Hindi (full UI translation via a language toggle, not just labels) and both Light and Dark theme (toggle in the top bar, persisted across the session).

BRAND

Name: ASTREA — "Stay Prepared, Stay Safe." Logo is a compass/star mark in orange next to the wordmark "ASTREA."

THEME — DARK MODE (default)

- App background: #0B1A13 (rich forest black)

- Surface / card background: #11261C

- Elevated cards: #162E22

- Primary text: #F8FAFC

- Secondary text: #CBD5E1

- Borders: #1E3A2F

THEME — LIGHT MODE

- App background: #FCF8FF (soft lavender-white)

- Card background: #FFFFFF

- Primary text: #312E81 (deep navy)

- Secondary text: #475569

- Borders: #E5DFFF

SEMANTIC COLORS (identical in both themes, never repurposed for decoration)

- Primary brand / navigation / primary actions: #F97316 (orange)

- Secondary brand / success / safe status: #22C55E (green)

- Warning: #F59E0B (amber)

- Danger / Emergency / SOS: #EF4444 (bright red) — reserved exclusively for emergencies

- Information: #38BDF8 (sky blue)

- Secondary accent: #763AE8 (lavender purple)

- Community / Family: #EC4899 (soft pink)

- Input focus ring: #22C55E

- Hover glow: rgba(249,115,22,0.18)

DESIGN LANGUAGE

- Calm, high-contrast, "aviation/emergency-services" precision — not a playful SaaS look. No glassmorphism in dark mode; very subtle glassmorphism allowed in light mode only.

- Rounded corners: 18px on cards, 12–16px on buttons and inputs.

- Soft, diffuse, low-opacity shadows — no heavy elevation.

- Typography: Inter for body text, Poppins SemiBold or Archivo SemiBold for headings. Large bold headings, 150–160% line height, native Devanagari support for Hindi.

- Icons: rounded-outline, 2px stroke, filled only when active/selected. Colorful but never oversaturated.

- Minimum 16px body text, minimum 44×44px tap targets, generous whitespace.

- Motion: minimal and purposeful only — e.g. a pulsing ring on any live/critical indicator, a subtle shimmer on syncing states. Nothing decorative.

- Status chips: pill-shaped with colored outlines matching the semantic palette.

LAYOUT

Fixed left sidebar (collapsible) with: Overview, Live Map, Reports, Resources, Volunteers, Community, AI Commander, Settings. Top bar with: ASTREA logo, current date/time, organization name, language toggle (EN/HI), theme toggle (light/dark), notification bell with badge, role-based user avatar with dropdown.

PAGE 1 — Overview / Dashboard Home

Top KPI strip, five compact stat cards each with an icon and a severity-colored trend indicator: Active SOS Count (with trend arrow), Critical Cases, Available Teams, Hospital Occupancy %, Shelter Occupancy %.

Live Incident Map (largest panel on the page): real-time map with color-coded severity clusters (Critical red / High orange / Medium amber / Low green), filterable layers (severity levels, Shelters, Hospitals, Teams), zoom/pan controls, and click-to-drill-down on any marker opening a case detail side panel (type, location, severity, assigned team, timestamp, quick actions).

AI Commander Brief (right panel, alongside the map): a concise auto-generated situational summary as 4–6 plain-language bullets (e.g. "Flood worsening in Sector B/C," "32 critical SOS pending," "Recommend deploying 2 rescue boats to Sector B"), a visible timestamp and refresh indicator, a confidence/recency cue, and a "View Full Report" button. Frame this explicitly as decision support — it recommends, a human authorizes. Include a small chat input below it so an officer can ask follow-up questions in plain language.

Lower grid, four panels:

- Recent Reports — live list with type icon, location, severity tag, time, sorted by AI triage score by default with a manual sort override.

- Resource Allocation — rescue teams, boats, ambulances, food packs, medical kits, each shown as an allocated/available ratio bar.

- Area Health Score — per-sector list showing Stable / Under Observation / High Risk / Critical as color-coded status chips.

- Community Summary — aggregate counts from citizen check-ins: Safe, Need Supplies, Need Rescue, Medical Emergency, Volunteers Available, Shelters Available.

PAGE 2 — Live Map (full screen version of the Overview map)

Same map, larger, with a persistent left filter panel (severity, incident type, resource layers, date range) and a searchable location bar.

PAGE 3 — Reports

Full incident table. Columns: ID, Type (with icon), Location, Severity badge, Status badge, Assigned Team, Reported At, Quick Actions (View / Assign / Resolve). Search input, severity filter dropdown, status filter dropdown, district/region filter. Clicking a row opens a detail drawer with the full report, any attached photo/voice note, and an activity log.

PAGE 4 — Resources

Grid of resource categories (Ambulances, Fire Trucks, Police Units, Rescue Helicopters, Boats, Medical Kits, Food Packs) each showing Available vs. Deployed counts as progress bars, with a "Reassign" action per category and a district-level breakdown table below.

PAGE 5 — Volunteers (Volunteer Management)

Volunteer list view: table/grid of registered volunteers with Name, Photo/Avatar, Skills tags (Medical, Rescue, Logistics, Food, Transport, Counseling, Other), Availability status (Available / On Assignment / Offline) as a colored chip, Vehicle availability icon, District/Area, and a "View Profile" action. Include search, skill filter, and availability filter.

Volunteer Detail Page (opens from the list): 

- Header: volunteer photo, name, verification badge (Verified / Pending Verification), contact info (phone, area), current availability status chip.

- Skills & Expertise section: tag list matching the skill categories above.

- Availability Window: displayed schedule/hours.

- Vehicle info: type and availability toggle state.

- Assignment History: a timeline/list of past deployments (date, incident type, location, outcome status).

- Current Assignment: if active, a card showing the live task with location and status.

- Actions: "Assign to Incident" (opens a picker of open incidents), "Contact Volunteer," "Mark Unavailable," "Verify/Revoke Verification" (admin-only styling).

- A short note visible on the page: "Volunteer data is only shared with verified authorities" — plain-language consent/privacy note, styled as a quiet info banner, not an alarming one.

PAGE 6 — Community

Aggregate check-in dashboard: large status breakdown (Safe / Need Supplies / Need Rescue / Medical Emergency / Offer Shelter / Available to Volunteer) as scannable cards with counts, plus a filterable, searchable list of individual check-ins by district.

PAGE 7 — AI Commander (full page)

Expanded version of the Overview brief: full situational report history (past briefs, timestamped), a chat-style interface for officers to query the AI ("What resources are near Sector B?", "Generate evacuation plan for Sector C"), and an actionable recommendations list where each item has an "Approve & Execute" button that transitions Pending → Executing… → Deployed. Always framed as recommend-then-human-authorizes, never fully autonomous.

PAGE 8 — Settings

Language (English/Hindi), theme (light/dark), notification preferences, user role management, organization info, data/privacy settings.

FUNCTIONAL REQUIREMENTS

- All interactive elements must actually work with React state — no dead buttons. Filters, search, sort, theme toggle, and language toggle must all visibly change the UI.

- Language toggle switches all visible UI text between English and Hindi (Devanagari), not just a subset of labels.

- Theme toggle switches all pages between the dark and light palettes defined above, consistently — no page should retain hardcoded colors from the other theme.

- Use realistic mock data throughout (Indian districts/cities — Ahmedabad, Surat, Rajkot, Vadodara, Kutch, Agra — for locations), no lorem ipsum.

- Dashboard must show a graceful "last known data" state if a data feed is simulated as dropped, rather than a blank/broken screen.

- Responsive down to tablet width; this is primarily a desktop console.

- Use Lucide icons, Recharts for any charts, and a mapping library (Leaflet/react-leaflet) for the map pages.

Build this as a modular React + Tailwind CSS app, one component file per page/section, with clean state management so the theme and language toggles are global and persist across navigation.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/af476bcb-cd20-4077-b978-dece7f04c9c5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
