# ASTRAEA Quick Start Guide

## Installation (30 seconds)

```bash
cd /vercel/share/v0-project
pnpm install
pnpm dev
```

Open http://localhost:3000 in your browser.

---

## Navigation

### Citizen App
Access via: http://localhost:3000/citizen

**Bottom Navigation Tabs:**
- 🏠 Home → Main dashboard with alerts and shelters
- 🆘 SOS → Emergency signal activation
- 🗺️ Maps → View incidents and shelters
- 🔔 Alerts → Alert center with filters
- 👤 Profile → User settings and contacts

### Command Center Dashboard
Access via: http://localhost:3000/command-center

**Sidebar Navigation (Desktop):**
- 📊 Operational Dashboard → Real-time overview
- 🚨 Incidents → Incident tracking
- 📦 Resources → Inventory management
- 📈 Analytics → Statistics and trends
- 👥 Personnel → Team management

---

## Key Features Overview

### Citizen App

**1. Emergency SOS** (`/citizen/sos`)
- Large red SOS button
- One-tap emergency alert
- Location sharing
- Emergency contact notification

**2. Home Dashboard** (`/citizen/home`)
- Safety status indicator
- Nearby shelters (swipe to see all)
- Active alerts feed
- Quick action buttons

**3. Shelters** (`/citizen/shelters`)
- Browse available shelters
- Capacity information
- Call and navigate buttons
- Filter by status

**4. Alerts** (`/citizen/alerts`)
- Categorized emergency alerts
- Filter by severity
- Dismiss individual alerts
- Timestamp tracking

**5. Check-In** (`/citizen/check-in`)
- Share safety status
- Notify emergency contacts
- Community statistics
- Update anytime

**6. Maps** (`/citizen/maps`)
- Area map display
- Incident locations
- Shelter markers
- Filter views

**7. Profile** (`/citizen/profile`)
- Edit user information
- Manage emergency contacts
- Settings and preferences
- Logout option

### Command Center Dashboard

**1. Main Dashboard** (`/command-center`)
- KPI metrics (incidents, capacity, resources)
- AI Commander Brief summary
- SOS Queue with priority
- Active incidents list
- Volunteer availability
- Resource inventory
- Click any card to see details in drawer

**2. Incidents** (`/command-center/incidents`)
- Incident statistics
- Detailed incident tracking
- Rescue metrics
- Status monitoring

**3. Resources** (`/command-center/resources`)
- Inventory levels
- Allocation tracking
- Low stock alerts
- Availability percentage

**4. Analytics** (`/command-center/analytics`)
- Event statistics
- Timeline analysis
- Performance metrics
- Utilization trends

**5. Personnel** (`/command-center/personnel`)
- Team overview
- Individual staff tracking
- Location monitoring
- Status indicators (Active/Break)

---

## Color Legend

| Color | Meaning | Examples |
|-------|---------|----------|
| 🔴 Red | Emergency/Critical | SOS, urgent alerts, critical incidents |
| 🟢 Green | Safe/OK | All clear status, available resources |
| 🔵 Blue | Information | General info, secondary actions |
| 🟠 Orange | Warning | Caution alerts, capacity warnings |
| 🟡 Gold | Action/Primary | Buttons, accents, important info |

---

## Common Tasks

### Check Emergency Status
1. Open Citizen App
2. Go to Home (🏠)
3. Look at "Your Status" card
4. See current safety level

### Find Nearest Shelter
1. Go to Shelters (from home or sidebar)
2. View list sorted by distance
3. Click "Navigate" button
4. Or call shelter directly

### Send Emergency Alert
1. Go to SOS (🆘)
2. Click large red SOS button
3. Confirm location sharing
4. Contacts will be notified

### Check Incident Status
1. Go to Command Center
2. Click "Incidents" in sidebar
3. View all active incidents
4. Click for detailed information

### Monitor Resources
1. Go to Command Center
2. Click "Resources" in sidebar
3. Check inventory levels
4. View utilization percentages

### Track Team
1. Go to Command Center
2. Click "Personnel" in sidebar
3. View all staff members
4. Check status (Active/Break)
5. See location assignments

---

## Customization Tips

### Change Brand Color (Gold)
Edit `app/globals.css`:
```css
--color-astraea-gold: #FFB347;  /* Your color */
```

### Add New Shelter
Edit `app/citizen/shelters/page.tsx`, add to `shelters` array:
```tsx
{
  id: '6',
  name: 'Your Shelter',
  location: 'Address',
  distance: '3 km',
  capacity: '200/250',
  currentCapacity: 200,
  maxCapacity: 250,
  status: 'open',
  phone: '+1-555-0106',
  amenities: ['Beds', 'Food'],
}
```

### Add New Alert Type
Edit `components/status-indicator.tsx`, add to `statusConfig` object.

### Modify Dashboard KPIs
Edit `app/command-center/page.tsx`, update `kpis` array with new metrics.

---

## Component Reference

### Status Indicator
```tsx
<StatusIndicator status="emergency" label="Critical" animated={true} />
```

### Card Component
```tsx
<AstraeaCard variant="emergency|safe|info|default|warning">
  Content
</AstraeaCard>
```

### KPI Card
```tsx
<KPICard 
  label="Active Incidents" 
  value="12" 
  trend="down"
  trendValue="-2 this hour"
  icon={<AlertTriangle />}
/>
```

### Shelter Card
```tsx
<ShelterCard 
  name="Central Community Center"
  location="123 Main St"
  distance="0.8 km"
  capacity="340/500"
  currentCapacity={340}
  maxCapacity={500}
  status="open"
  phone="+1-555-0101"
  amenities={['Beds', 'Food', 'Medical']}
  onNavigate={() => console.log('Navigate')}
/>
```

---

## File Structure for Quick Reference

```
Quick Navigation:
📱 Citizen App Pages
  └─ app/citizen/
    ├─ page.tsx         (Splash)
    ├─ home/page.tsx    (Dashboard)
    ├─ sos/page.tsx     (Emergency)
    ├─ shelters/page.tsx (Shelters)
    ├─ alerts/page.tsx  (Alerts)
    ├─ profile/page.tsx (Profile)
    ├─ check-in/page.tsx (Check-in)
    ├─ maps/page.tsx    (Maps)
    └─ report/page.tsx  (Report)

🖥️ Command Center Pages
  └─ app/command-center/
    ├─ page.tsx         (Dashboard)
    ├─ incidents/page.tsx
    ├─ resources/page.tsx
    ├─ analytics/page.tsx
    └─ personnel/page.tsx

🎨 Shared Components
  └─ components/
    ├─ status-indicator.tsx
    ├─ astraea-card.tsx
    ├─ shelter-card.tsx
    ├─ mobile-nav.tsx
    ├─ command-center-sidebar.tsx
    ├─ emergency-banner.tsx
    └─ mobile-header.tsx

🎯 Design System
  └─ app/
    └─ globals.css      (Colors, theme)
```

---

## Keyboard Shortcuts

### General
- `Tab` - Navigate between elements
- `Enter` - Activate buttons/links
- `Escape` - Close modals/sidebars

### Navigation
- `/citizen` - Go to Citizen App
- `/command-center` - Go to Dashboard

---

## Troubleshooting

### Dev server not starting
```bash
# Clear cache and restart
rm -rf .next
pnpm dev
```

### Styles not appearing
- Check that `app/globals.css` is imported
- Verify Tailwind classes are spelled correctly
- Rebuild with `pnpm build`

### Component not working
- Check TypeScript errors: `pnpm type-check`
- Verify imports are correct
- Check browser console for errors

### Port 3000 already in use
```bash
# Use different port
pnpm dev -- -p 3001
```

---

## Performance Tips

- Use production build for testing: `pnpm build && pnpm start`
- Check performance with browser DevTools
- Monitor bundle size: `next build --analyze` (if available)
- Check Core Web Vitals in dashboard

---

## Accessibility Testing

- Keyboard navigate using Tab key
- Check color contrast with browser tools
- Test with screen readers (macOS: VoiceOver)
- Verify touch targets are 44x44px+

---

## API Integration

Ready to connect to your backend:

1. **Citizen Alerts** - Replace mock data in `app/citizen/home/page.tsx`
2. **Shelters** - Connect to shelter database in `app/citizen/shelters/page.tsx`
3. **SOS Signals** - POST to your API in `app/citizen/sos/page.tsx`
4. **Incidents** - Fetch from API in `app/command-center/page.tsx`
5. **Personnel** - Connect team database in `app/command-center/personnel/page.tsx`

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] API endpoints set
- [ ] Authentication integrated
- [ ] Build successful: `pnpm build`
- [ ] No TypeScript errors: `pnpm type-check`
- [ ] No linting issues: `pnpm lint`
- [ ] Responsive design tested
- [ ] Accessibility verified
- [ ] Performance optimized

---

## Support

For detailed information:
- 📖 Read `README.md` for overview
- 📘 Read `ASTRAEA_DOCUMENTATION.md` for complete guide
- 📋 Read `BUILD_SUMMARY.md` for project details

---

**Last Updated**: 2024
**Version**: 1.0.0
