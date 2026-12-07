# Aurum & Blade — Bespoke Barbershop & Grooming House

A modern, luxury bespoke barbershop and grooming apothecary web application crafted for **Aurum & Blade** (412 Crosby Street, SoHo, New York). Designed with a warm architectural obsidian, dark walnut, travertine stone, and brushed aged brass aesthetic.

---

## Features

- **Editorial Hero & Quantitative Studio Ledger**: Split-screen architectural showcase with immediate next-available chair allocation and studio performance metrics (98.4% client retention, 45–90 minute dedicated chair blocks, 5.5-week grow-out engineering).
- **Interactive Service Menu & Hair Texture Diagnostic**:
  - Filter services by category (*All Services*, *Hair Architecture*, *Razor & Beard*, *Executive Packages*).
  - Filter by hair structure (*Wavy & Coarse*, *Fine & Straight*, *Coiled & Textured*) to highlight recommended cutting and conditioning rituals.
  - One-click selection that syncs directly with the Chair Reservation Studio.
- **Master Barbers & Verified Client Ledger**:
  - Interactive roster for Chair 01 (*Julian Vance*), Chair 02 (*Mateo Rossi*), and Chair 03 (*Marcus Thorne*) detailing years of experience, signature Japanese steel instruments, and schedules.
  - Adjacent attributable client testimonials with concrete before-and-after grow-out and grooming outcomes.
- **Small-Batch Grooming Apothecary & In-Studio Pickup Bag**:
  - Browse in-house botanical formulations (*Formula No. 04 Sandalwood & Bergamot Beard Oil*, *Formula No. 07 Kaolin & Beeswax Matte Styling Pomade*, *Formula No. 12 Post-Shave Botanical Recovery Serum*).
  - Add items to a slide-over pickup bag that automatically integrates with your chair reservation total.
- **Direct Chair Reservation Studio**:
  - Configure service, master barber, date, EST time slot, and complimentary arrival pour (*Double Ristretto Espresso*, *Japanese Single Malt*, *Cold-Pressed Yuzu Tonic*, or *Kyoto Slow-Drip Cold Brew*).
  - Validated client dossier form with instant booking confirmation reference code and downloadable `.ics` calendar invite.

---

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, TypeScript)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Typography**:
  - Display: `Playfair Display`
  - Body: `Plus Jakarta Sans`
  - Tabular Data & Pricing: `JetBrains Mono`
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
├── app/
│   ├── globals.css          # Tailwind v4 imports & typography theme tokens
│   ├── layout.tsx           # Root layout, Google Fonts setup, OpenGraph metadata
│   └── page.tsx             # Main entry page rendering BarberWebsite
├── components/
│   └── barber-website.tsx   # Interactive barbershop experience & booking engine
├── lib/
│   ├── barber-data.ts       # Services, master barbers, client ledger & apothecary catalog
│   └── utils.ts             # Class merging helpers
├── src/assets/images/       # High-resolution editorial barbershop & apothecary imagery
└── metadata.json            # Application metadata configuration
```

---

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build for production**:
   ```bash
   npm run build
   npm start
   ```
