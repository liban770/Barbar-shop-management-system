'use client';

import React, {useState, useMemo} from 'react';
import Image from 'next/image';
import {
  Scissors,
  Calendar,
  Clock,
  Check,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Phone,
  ShoppingBag,
  Sparkles,
  Download,
  X,
  Plus,
  Minus,
} from 'lucide-react';

import heroInteriorImg from '@/src/assets/images/hero_barber_interior_1796629080251.jpg';
import servicePrecisionFadeImg from '@/src/assets/images/service_precision_fade_1796629082471.jpg';
import serviceHotTowelShaveImg from '@/src/assets/images/service_hot_towel_shave_1796629083709.jpg';
import barberMasterFounderImg from '@/src/assets/images/barber_master_founder_1796629085867.jpg';
import groomingApothecaryImg from '@/src/assets/images/grooming_apothecary_products_1796629086046.jpg';

import {
  BARBER_SERVICES,
  MASTER_BARBERS,
  CLIENT_TESTIMONIALS,
  APOTHECARY_PRODUCTS,
  AVAILABLE_TIME_SLOTS,
  LOUNGE_POURS,
  type ServiceCategory,
  type HairTextureFilter,
} from '@/lib/barber-data';

interface BookingConfirmation {
  referenceCode: string;
  serviceTitle: string;
  servicePrice: number;
  serviceDuration: number;
  barberName: string;
  barberChair: string;
  dateLabel: string;
  timeSlot: string;
  loungePour: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  apothecaryItems: {name: string; quantity: number; price: number}[];
  totalAmount: number;
}

const UPCOMING_DATES = [
  {id: 'today', label: 'Today, Dec 7', shortDay: 'Mon 07', fullDate: '2026-12-07'},
  {id: 'tomorrow', label: 'Tue, Dec 8', shortDay: 'Tue 08', fullDate: '2026-12-08'},
  {id: 'wed', label: 'Wed, Dec 9', shortDay: 'Wed 09', fullDate: '2026-12-09'},
  {id: 'thu', label: 'Thu, Dec 10', shortDay: 'Thu 10', fullDate: '2026-12-10'},
  {id: 'fri', label: 'Fri, Dec 11', shortDay: 'Fri 11', fullDate: '2026-12-11'},
];

export default function BarberWebsite() {
  // Interactive Service Menu Filter States
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [activeTexture, setActiveTexture] = useState<HairTextureFilter>('all');

  // Interactive Master Barber Spotlight State
  const [highlightedBarberId, setHighlightedBarberId] = useState<string>(MASTER_BARBERS[0].id);

  // Interactive Apothecary Bag State (Product ID -> Quantity)
  const [bagQuantities, setBagQuantities] = useState<Record<string, number>>({
    'beard-oil-04': 0,
    'styling-pomade-07': 0,
    'aftershave-serum-12': 0,
  });
  const [isBagDrawerOpen, setIsBagDrawerOpen] = useState(false);

  // Interactive Chair Reservation Studio States
  const [selectedServiceId, setSelectedServiceId] = useState<string>(BARBER_SERVICES[0].id);
  const [selectedBarberId, setSelectedBarberId] = useState<string>(MASTER_BARBERS[0].id);
  const [selectedDateId, setSelectedDateId] = useState<string>(UPCOMING_DATES[1].id);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('11:45');
  const [selectedLoungePour, setSelectedLoungePour] = useState<string>(LOUNGE_POURS[0]);

  // Client Form States
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [bookingConfirmation, setBookingConfirmation] = useState<BookingConfirmation | null>(null);

  // Filtered Services
  const filteredServices = useMemo(() => {
    return BARBER_SERVICES.filter((service) => {
      const categoryMatch = activeCategory === 'all' || service.category === activeCategory;
      const textureMatch =
        activeTexture === 'all' || service.recommendedTextures.includes(activeTexture);
      return categoryMatch && textureMatch;
    });
  }, [activeCategory, activeTexture]);

  const selectedService = useMemo(
    () => BARBER_SERVICES.find((s) => s.id === selectedServiceId) || BARBER_SERVICES[0],
    [selectedServiceId]
  );

  const selectedBarber = useMemo(
    () => MASTER_BARBERS.find((b) => b.id === selectedBarberId) || MASTER_BARBERS[0],
    [selectedBarberId]
  );

  const selectedDate = useMemo(
    () => UPCOMING_DATES.find((d) => d.id === selectedDateId) || UPCOMING_DATES[0],
    [selectedDateId]
  );

  // Apothecary Bag Summary
  const selectedApothecaryItems = useMemo(() => {
    return APOTHECARY_PRODUCTS.filter((p) => (bagQuantities[p.id] || 0) > 0).map((p) => ({
      ...p,
      quantity: bagQuantities[p.id] || 0,
    }));
  }, [bagQuantities]);

  const apothecarySubtotal = useMemo(() => {
    return selectedApothecaryItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [selectedApothecaryItems]);

  const totalBagCount = useMemo(() => {
    return Object.values(bagQuantities).reduce((sum, count) => sum + count, 0);
  }, [bagQuantities]);

  const totalCombinedOrder = selectedService.price + apothecarySubtotal;

  // Handlers
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  const handleSelectServiceForBooking = (serviceId: string) => {
    setSelectedServiceId(serviceId);
    setBookingConfirmation(null);
    scrollToSection('booking');
  };

  const handleSelectBarberForBooking = (barberId: string) => {
    setSelectedBarberId(barberId);
    setHighlightedBarberId(barberId);
    setBookingConfirmation(null);
    scrollToSection('booking');
  };

  const updateApothecaryQuantity = (productId: string, delta: number) => {
    setBagQuantities((prev) => {
      const current = prev[productId] || 0;
      const next = Math.max(0, Math.min(5, current + delta));
      return {...prev, [productId]: next};
    });
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedPhone = clientPhone.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name so we can prepare your chair dossier.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please provide a valid email address for your calendar confirmation.');
      return;
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setFormError('Please enter a valid mobile number for SMS chair reminders.');
      return;
    }

    const refNumber = `AB-${Math.floor(1000 + Math.random() * 9000)}`;

    setBookingConfirmation({
      referenceCode: refNumber,
      serviceTitle: selectedService.title,
      servicePrice: selectedService.price,
      serviceDuration: selectedService.durationMinutes,
      barberName: selectedBarber.name,
      barberChair: selectedBarber.chairNumber,
      dateLabel: selectedDate.label,
      timeSlot: selectedTimeSlot,
      loungePour: selectedLoungePour,
      clientName: trimmedName,
      clientEmail: trimmedEmail,
      clientPhone: trimmedPhone,
      apothecaryItems: selectedApothecaryItems.map((item) => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      totalAmount: totalCombinedOrder,
    });
  };

  const handleDownloadCalendarInvite = () => {
    if (!bookingConfirmation) return;

    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Aurum & Blade//SoHo Barbershop//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${bookingConfirmation.serviceTitle} with ${bookingConfirmation.barberName} — Aurum & Blade`,
      'LOCATION:412 Crosby Street, SoHo, New York, NY 10012',
      `DESCRIPTION:Reservation Ref: ${bookingConfirmation.referenceCode}. Chair: ${bookingConfirmation.barberChair}. Complimentary Pour: ${bookingConfirmation.loungePour}.`,
      'STATUS:CONFIRMED',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], {type: 'text/calendar;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Aurum-Blade-${bookingConfirmation.referenceCode}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0C0B0A] text-[#F5F2EB] flex flex-col">
      {/* =====================================================================
          TOP BAR CONTRACT (Strict 1-row, 3-zone header separated by gap-8)
      ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0C0B0A]/95 backdrop-blur-md border-b border-[#26221E]">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-6 lg:px-10 h-16">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-display text-xl lg:text-2xl font-semibold tracking-tight text-[#F5F2EB] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C89D54]"
          >
            Aurum &amp; Blade
          </a>

          {/* Zone 2: 4–5 clean single-line text navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#A39B8F]"
          >
            <a
              href="#services"
              className="hover:text-[#F5F2EB] transition-colors duration-150 underline-offset-8 hover:underline whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#barbers"
              className="hover:text-[#F5F2EB] transition-colors duration-150 underline-offset-8 hover:underline whitespace-nowrap shrink-0"
            >
              Master Barbers
            </a>
            <a
              href="#ledger"
              className="hover:text-[#F5F2EB] transition-colors duration-150 underline-offset-8 hover:underline whitespace-nowrap shrink-0"
            >
              Client Ledger
            </a>
            <a
              href="#apothecary"
              className="hover:text-[#F5F2EB] transition-colors duration-150 underline-offset-8 hover:underline whitespace-nowrap shrink-0"
            >
              Apothecary
            </a>
            <a
              href="#booking"
              className="hover:text-[#F5F2EB] transition-colors duration-150 underline-offset-8 hover:underline whitespace-nowrap shrink-0"
            >
              Reserve Chair
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('booking')}
              className="px-5 py-2.5 text-xs font-semibold tracking-wide bg-[#C89D54] text-[#0C0B0A] rounded hover:bg-[#D5AD68] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F2EB]"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* =====================================================================
            1. HERO SECTION (2-Column items-stretch split + Full-Width 4-Column Ledger)
        ===================================================================== */}
        <section className="border-b border-[#26221E] pt-8 pb-12 lg:pt-12 lg:pb-16">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* 2-Column Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-between py-2">
                <div>
                  {/* Quiet Unboxed Regional Metadata */}
                  <div className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#A39B8F] mb-6">
                    <span>SoHo Flagship</span>
                    <span aria-hidden="true">·</span>
                    <span>412 Crosby Street, NYC</span>
                    <span aria-hidden="true">·</span>
                    <span>Established 2018</span>
                  </div>

                  {/* Display Headline (clamp(2.25rem, 4vw, 3.75rem) + text-balance) */}
                  <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#F5F2EB] text-balance mb-6">
                    Architectural Haircuts &amp; Straight-Razor Rituals.
                  </h1>

                  {/* Concrete Value Proposition */}
                  <p className="text-base lg:text-[17px] leading-relaxed text-[#B8B0A4] max-w-[62ch] mb-8">
                    We do not run 20-minute conveyor appointments. Every chair reservation at Aurum
                    &amp; Blade allocates 45 to 90 minutes of unhurried precision cutting, Japanese
                    cobalt shear tailoring, and multi-stage thermal linen shaves engineered to hold
                    their silhouette for five weeks.
                  </p>

                  {/* Primary Action + Secondary Clean Link */}
                  <div className="flex flex-wrap items-center gap-4 mb-10">
                    <button
                      type="button"
                      onClick={() => scrollToSection('booking')}
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold bg-[#C89D54] text-[#0C0B0A] rounded hover:bg-[#D5AD68] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Reserve Your Chair</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection('services')}
                      className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-medium text-[#F5F2EB] border border-[#2E2924] rounded hover:border-[#C89D54] hover:text-[#C89D54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Explore Service Menu</span>
                    </button>

                    {totalBagCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setIsBagDrawerOpen(true)}
                        className="inline-flex items-center gap-2 px-4 py-3.5 text-xs font-mono tabular-nums text-[#C89D54] border border-[#C89D54]/40 rounded hover:bg-[#1A1714] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Apothecary Bag ({totalBagCount})</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Live Studio Dossier / Immediate Next Chair Slot */}
                <div className="pt-6 border-t border-[#26221E] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#A39B8F] mb-1">
                      Next Open Chair Allocation · Tuesday, Dec 8
                    </div>
                    <div className="text-sm font-medium text-[#F5F2EB] font-mono tabular-nums">
                      11:45 EST · {selectedBarber.name} ({selectedBarber.chairNumber})
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedDateId('tomorrow');
                      setSelectedTimeSlot('11:45');
                      scrollToSection('booking');
                    }}
                    className="text-xs font-medium text-[#C89D54] hover:underline underline-offset-4 inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                  >
                    <span>Claim 11:45 Slot</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Visual Anchor Column (items-stretch, lg:h-full object-cover) */}
              <div className="lg:col-span-6 flex">
                <div className="relative w-full min-h-[340px] sm:min-h-[420px] lg:h-full rounded-lg overflow-hidden border border-[#2A2622] bg-gradient-to-br from-[#1C1916] via-[#141210] to-[#0C0B0A]">
                  {/* Resilient Fallback Underlay */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-[#6E665C]">
                    <Scissors className="w-8 h-8 mb-2 opacity-40" />
                    <span className="text-xs font-mono">
                      Aurum &amp; Blade · 412 Crosby Street Studio
                    </span>
                  </div>

                  <Image
                    src={heroInteriorImg}
                    alt="Interior of Aurum & Blade bespoke barbershop on Crosby Street featuring walnut cabinetry, travertine stone counters, and vintage leather barber chairs"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-center"
                  />

                  {/* Measured Contrast Scrim for Overlay Caption */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                  <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#D6CFC5] mb-1">
                        Crosby Street Atelier · Natural North-East Daylight
                      </p>
                      <p className="text-sm font-medium text-[#F5F2EB]">
                        Three Master Chairs · Custom Walnut &amp; Raw Roman Travertine
                      </p>
                    </div>
                    <span className="font-mono text-xs tabular-nums text-[#C89D54] whitespace-nowrap shrink-0">
                      40.7233° N, 73.9971° W
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Quantitative Studio Strip Below Hero Split */}
            <div className="mt-10 pt-8 border-t border-[#26221E] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              <div>
                <div className="font-mono text-2xl lg:text-3xl font-medium tabular-nums text-[#F5F2EB] mb-1">
                  98.4%
                </div>
                <div className="text-xs text-[#A39B8F]">
                  12-Month Client Return Rate Across 3 Master Chairs
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl lg:text-3xl font-medium tabular-nums text-[#F5F2EB] mb-1">
                  45 – 90 Min
                </div>
                <div className="text-xs text-[#A39B8F]">
                  Dedicated Chair Allocation Per Client · Never Double-Booked
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl lg:text-3xl font-medium tabular-nums text-[#F5F2EB] mb-1">
                  14,200+
                </div>
                <div className="text-xs text-[#A39B8F]">
                  Straight-Razor Thermal Towel Shaves Completed Since 2018
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl lg:text-3xl font-medium tabular-nums text-[#F5F2EB] mb-1">
                  5.5 Weeks
                </div>
                <div className="text-xs text-[#A39B8F]">
                  Median Structural Grow-Out Interval Before Next Trim
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            2. CORE CAPABILITIES & SERVICE MENU (#services)
        ===================================================================== */}
        <section id="services" className="py-16 lg:py-24 border-b border-[#26221E]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            {/* Section Header + Interactive Filter Controls */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-3">
                  <span>Service Menu &amp; Ritual Architecture</span>
                  <span aria-hidden="true">·</span>
                  <span>All Appointments Include Consultation &amp; Lounge Pour</span>
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F2EB] text-balance">
                  Precision Grooming &amp; Straight-Razor Services
                </h2>
              </div>

              {/* Interactive Segmented Category Filter (Functional Buttons) */}
              <div className="flex flex-wrap items-center gap-1 p-1 bg-[#141210] border border-[#26221E] rounded-lg self-start lg:self-end">
                {(
                  [
                    {id: 'all', label: 'All Services'},
                    {id: 'hair', label: 'Hair Architecture'},
                    {id: 'shave', label: 'Razor & Beard'},
                    {id: 'packages', label: 'Executive Packages'},
                  ] as {id: ServiceCategory; label: string}[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeCategory === tab.id
                        ? 'bg-[#C89D54] text-[#0C0B0A] font-semibold'
                        : 'text-[#A39B8F] hover:text-[#F5F2EB]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Hair Texture Diagnostic Bar */}
            <div className="mb-10 p-5 bg-[#141210] border border-[#26221E] rounded-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-medium text-[#F5F2EB] mb-0.5">
                  Filter by Hair Texture &amp; Growth Pattern
                </div>
                <div className="text-xs text-[#A39B8F]">
                  Select your primary hair structure to view tailored cutting &amp; conditioning
                  protocols.
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    {id: 'all', label: 'All Textures'},
                    {id: 'coarse', label: 'Wavy & Coarse'},
                    {id: 'fine', label: 'Fine & Straight'},
                    {id: 'coiled', label: 'Coiled & Textured'},
                  ] as {id: HairTextureFilter; label: string}[]
                ).map((tex) => (
                  <button
                    key={tex.id}
                    type="button"
                    onClick={() => setActiveTexture(tex.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTexture === tex.id
                        ? 'border-[#C89D54] bg-[#C89D54]/15 text-[#F5F2EB]'
                        : 'border-[#26221E] text-[#A39B8F] hover:text-[#F5F2EB] hover:border-[#3A342E]'
                    }`}
                  >
                    {tex.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Asymmetric Layout: Left 7 Columns Numbered Editorial Menu, Right 5 Columns Visual Spotlights */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left 7 Columns: Editorial Numbered Service Ledger */}
              <div className="lg:col-span-7 divide-y divide-[#26221E] border-t border-b border-[#26221E]">
                {filteredServices.map((service) => {
                  const isSelectedForBooking = selectedServiceId === service.id;

                  return (
                    <div
                      key={service.id}
                      className={`py-7 transition-colors duration-150 ${
                        isSelectedForBooking ? 'bg-[#141210]/70 -mx-4 px-4 rounded' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2.5">
                        <h3 className="text-lg lg:text-xl font-semibold text-[#F5F2EB]">
                          <span className="font-mono text-sm text-[#C89D54] mr-2.5 tabular-nums">
                            {service.index}.
                          </span>
                          {service.title}
                        </h3>
                        <div className="flex items-baseline gap-3 shrink-0">
                          <span className="text-xs font-mono tabular-nums text-[#A39B8F]">
                            {service.durationMinutes} MIN
                          </span>
                          <span aria-hidden="true" className="text-[#4A433C]">
                            ·
                          </span>
                          <span className="font-mono text-lg font-semibold tabular-nums text-[#F5F2EB]">
                            ${service.price}
                          </span>
                        </div>
                      </div>

                      {/* Service Description */}
                      <p className="text-sm leading-relaxed text-[#B8B0A4] mb-4 max-w-[65ch]">
                        {service.summary}
                      </p>

                      {/* Clean Unboxed Metadata + Direct Action Button */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A39B8F]">
                          <span>{service.categoryLabel}</span>
                          {service.includedRitual.map((item) => (
                            <React.Fragment key={item}>
                              <span aria-hidden="true">·</span>
                              <span>{item}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectServiceForBooking(service.id)}
                          className={`px-4 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto ${
                            isSelectedForBooking
                              ? 'bg-[#C89D54] text-[#0C0B0A]'
                              : 'border border-[#36302A] text-[#F5F2EB] hover:border-[#C89D54] hover:text-[#C89D54]'
                          }`}
                        >
                          {isSelectedForBooking ? 'Selected for Booking' : 'Select Ritual'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Right 5 Columns: Asymmetric Bento Visual Spotlights */}
              <div className="lg:col-span-5 flex flex-col gap-8">
                {/* Visual Card 1: Precision Scissor & Taper Work */}
                <div className="border border-[#26221E] rounded-lg overflow-hidden bg-[#141210]">
                  <div className="relative aspect-[4/3] w-full bg-[#1C1916]">
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-[#6E665C]">
                      Scissor-Over-Comb Architecture
                    </div>
                    <Image
                      src={servicePrecisionFadeImg}
                      alt="Master barber performing precision scissor-over-comb haircut in natural window light"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <span className="text-xs font-mono text-[#E2DCD3]">
                        01. Cranial Bone &amp; Crown Mapping
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#C89D54]">45 MIN</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-2">
                      <span>Japanese Cobalt Alloy</span>
                      <span aria-hidden="true">·</span>
                      <span>Zero Thinning-Shear Damage</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#F5F2EB] mb-2">
                      Engineered for the Week-Four Grow-Out
                    </h3>
                    <p className="text-sm text-[#B8B0A4] leading-relaxed">
                      Rather than stripping bulk with serrated thinning shears that leave frizzy ends,
                      we carve internal channels with solid-blade Japanese shears so weight settles
                      cleanly as it lengthens.
                    </p>
                  </div>
                </div>

                {/* Visual Card 2: Hot Towel Straight-Razor Ritual */}
                <div className="border border-[#26221E] rounded-lg overflow-hidden bg-[#141210]">
                  <div className="relative aspect-[4/3] w-full bg-[#1C1916]">
                    <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-[#6E665C]">
                      Thermal Linen &amp; Straight-Razor Ritual
                    </div>
                    <Image
                      src={serviceHotTowelShaveImg}
                      alt="Steaming white linen towel, ceramic lather bowl with silver-tip badger brush, and Japanese straight razor on dark stone counter"
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                      <span className="text-xs font-mono text-[#E2DCD3]">
                        03. Three-Towel Thermal Compression
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#C89D54]">145°F</span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-2">
                      <span>Eucalyptus Steam</span>
                      <span aria-hidden="true">·</span>
                      <span>Cold Alabaster Stone Finish</span>
                    </div>
                    <h3 className="text-base font-semibold text-[#F5F2EB] mb-2">
                      Traditional Two-Pass Feather-Blade Shave
                    </h3>
                    <p className="text-sm text-[#B8B0A4] leading-relaxed">
                      Every straight-razor session uses a fresh surgical-grade platinum blade, warm
                      tallow lather whipped in small ceramic bowls, and a chilled stone compression to
                      close pores without alcohol burn.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            3. MASTER BARBERS (#barbers) & ADJACENT CLIENT LEDGER PROOF (#ledger)
        ===================================================================== */}
        <section id="barbers" className="py-16 lg:py-24 border-b border-[#26221E] bg-[#100E0C]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-3">
                <span>The Crosby Street Roster</span>
                <span aria-hidden="true">·</span>
                <span>Minimum 11 Years Behind the Chair</span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F2EB] text-balance mb-4">
                Three Master Chairs. Uncompromising Standards.
              </h2>
              <p className="text-sm lg:text-base text-[#B8B0A4] leading-relaxed">
                Select a master barber below to inspect their cutting discipline, signature instruments,
                and weekly schedule, or assign them directly to your appointment.
              </p>
            </div>

            {/* Asymmetric Grid: Left 5 Cols Founder Editorial Portrait, Right 7 Cols Interactive Chair Roster */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left 5 Cols: Founder Portrait */}
              <div className="lg:col-span-5 flex">
                <div className="relative w-full min-h-[420px] lg:h-full rounded-lg overflow-hidden border border-[#26221E] bg-[#161412]">
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-[#6E665C]">
                    Julian Vance · Founder &amp; Master Barber
                  </div>
                  <Image
                    src={barberMasterFounderImg}
                    alt="Portrait of founder and master barber Julian Vance wearing a heavy waxed canvas apron inside Aurum & Blade"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="flex items-center gap-2 text-xs text-[#C89D54] mb-1">
                      <span>Chair 01</span>
                      <span aria-hidden="true">·</span>
                      <span>Savile Row &amp; SoHo</span>
                      <span aria-hidden="true">·</span>
                      <span>16 Years Experience</span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#F5F2EB] mb-2">
                      Julian Vance — Founder &amp; Master Barber
                    </h3>
                    <p className="text-xs leading-relaxed text-[#D6CFC5]">
                      &ldquo;A great haircut is measured on day thirty-five, not the first five
                      minutes after you leave the mirror.&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 7 Cols: Interactive Master Barber Roster */}
              <div className="lg:col-span-7 flex flex-col justify-between divide-y divide-[#26221E] border-t border-b border-[#26221E]">
                {MASTER_BARBERS.map((barber) => {
                  const isAssigned = selectedBarberId === barber.id;
                  const isHighlighted = highlightedBarberId === barber.id;

                  return (
                    <div
                      key={barber.id}
                      onClick={() => setHighlightedBarberId(barber.id)}
                      className={`py-7 transition-colors duration-150 cursor-pointer ${
                        isHighlighted ? 'bg-[#171412] -mx-4 px-4 rounded' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-1">
                            <span className="font-mono text-[#C89D54]">{barber.chairNumber}</span>
                            <span aria-hidden="true">·</span>
                            <span>{barber.role}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">
                              {barber.experienceYears} Yrs Experience
                            </span>
                          </div>
                          <h3 className="text-xl font-semibold text-[#F5F2EB]">{barber.name}</h3>
                        </div>

                        <div className="text-xs font-mono tabular-nums text-[#A39B8F] shrink-0">
                          Retention: <span className="text-[#F5F2EB]">{barber.retentionRate}</span>
                        </div>
                      </div>

                      <p className="text-sm text-[#B8B0A4] leading-relaxed mb-4 max-w-[64ch]">
                        {barber.bio}
                      </p>

                      {/* Clean Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#A39B8F] mb-4">
                        <span className="text-[#E2DCD3]">Specialties:</span>
                        {barber.specialties.map((spec, idx) => (
                          <React.Fragment key={spec}>
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <span>{spec}</span>
                          </React.Fragment>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <div className="text-xs text-[#A39B8F] font-mono tabular-nums">
                          {barber.availabilityDays} · {barber.signatureTool}
                        </div>

                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSelectBarberForBooking(barber.id);
                          }}
                          className={`px-4 py-2 text-xs font-semibold rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto ${
                            isAssigned
                              ? 'bg-[#C89D54] text-[#0C0B0A]'
                              : 'border border-[#36302A] text-[#F5F2EB] hover:border-[#C89D54] hover:text-[#C89D54]'
                          }`}
                        >
                          {isAssigned
                            ? `Assigned (${barber.chairNumber})`
                            : `Book with ${barber.name.split(' ')[0]}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Claim-to-Proof Adjacency: Attributable Client Ledger (#ledger) Immediately Adjacent */}
            <div id="ledger" className="mt-20 pt-16 border-t border-[#26221E]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-2">
                    <span>Verified Client Dossier</span>
                    <span aria-hidden="true">·</span>
                    <span>Measured Outcomes Across Multi-Year Memberships</span>
                  </div>
                  <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[#F5F2EB]">
                    Substantiated Results from the Chair Ledger
                  </h3>
                </div>
                <div className="text-xs font-mono tabular-nums text-[#A39B8F]">
                  4.98 / 5.00 Average Across 1,840 Verified Chair Sessions
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {CLIENT_TESTIMONIALS.map((item) => (
                  <article
                    key={item.id}
                    className="p-6 bg-[#141210] border border-[#26221E] rounded-lg flex flex-col justify-between"
                  >
                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#A39B8F] mb-4 font-mono tabular-nums">
                        <span className="text-[#C89D54]">{item.barberName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.tenureLabel}</span>
                      </div>

                      {/* Concrete Before/Change/Outcome Statement */}
                      <p className="text-xs font-medium text-[#E2DCD3] pb-4 mb-4 border-b border-[#26221E] leading-relaxed">
                        Outcome: {item.beforeAfterStatement}
                      </p>

                      <blockquote className="text-sm text-[#B8B0A4] leading-relaxed mb-6">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>

                    <div className="pt-4 border-t border-[#26221E]">
                      <div className="text-sm font-semibold text-[#F5F2EB]">{item.clientName}</div>
                      <div className="text-xs text-[#A39B8F]">
                        {item.role}, {item.organization}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            4. SMALL-BATCH GROOMING APOTHECARY (#apothecary)
        ===================================================================== */}
        <section id="apothecary" className="py-16 lg:py-24 border-b border-[#26221E]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-3">
                  <span>In-House Botanical Formulations</span>
                  <span aria-hidden="true">·</span>
                  <span>Reserve for In-Studio Chair Pickup</span>
                </div>
                <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F2EB] text-balance">
                  Small-Batch Grooming Apothecary
                </h2>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-xs font-mono tabular-nums text-[#A39B8F]">
                  Reserved in Bag: {totalBagCount} {totalBagCount === 1 ? 'Item' : 'Items'} ($
                  {apothecarySubtotal})
                </span>
                <button
                  type="button"
                  onClick={() => setIsBagDrawerOpen(true)}
                  className="px-4 py-2 text-xs font-semibold border border-[#36302A] text-[#F5F2EB] rounded hover:border-[#C89D54] hover:text-[#C89D54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Review Pickup Bag
                </button>
              </div>
            </div>

            {/* Studio Product Banner + 3 Apothecary Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left 5 Columns: Studio Apothecary Feature Photograph */}
              <div className="lg:col-span-5 flex">
                <div className="relative w-full min-h-[320px] lg:h-full rounded-lg overflow-hidden border border-[#26221E] bg-[#161412]">
                  <div className="absolute inset-0 flex items-center justify-center text-xs font-mono text-[#6E665C]">
                    Aurum &amp; Co. Botanical Apothecary
                  </div>
                  <Image
                    src={groomingApothecaryImg}
                    alt="Smoked amber glass beard oil dropper bottles, matte black styling pomade jar, and solid brass comb on raw travertine stone"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6">
                    <div className="text-xs text-[#C89D54] font-mono mb-1">
                      Formulated in Brooklyn · Cold-Pressed Botanicals
                    </div>
                    <p className="text-sm font-medium text-[#F5F2EB] mb-1">
                      Zero Silicones, Parabens, or Synthetic Fragrance Oils
                    </p>
                    <p className="text-xs text-[#D6CFC5]">
                      Every formulation we use behind the chair is compounded in 200-unit numbered
                      batches and available to add to your appointment reservation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right 7 Columns: 3 Product Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-6">
                {APOTHECARY_PRODUCTS.map((product) => {
                  const qty = bagQuantities[product.id] || 0;

                  return (
                    <div
                      key={product.id}
                      className="p-6 bg-[#141210] border border-[#26221E] rounded-lg flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-150"
                    >
                      <div>
                        {/* Clean Unboxed Metadata */}
                        <div className="flex items-center justify-between text-xs text-[#A39B8F] font-mono tabular-nums mb-3">
                          <span>{product.code}</span>
                          <span>{product.availability}</span>
                        </div>

                        <h3 className="text-base font-semibold text-[#F5F2EB] mb-1">
                          {product.name}
                        </h3>
                        <p className="text-xs text-[#C89D54] mb-4">{product.subtitle}</p>

                        <p className="text-xs text-[#B8B0A4] leading-relaxed mb-4">
                          {product.description}
                        </p>

                        <div className="pt-3 border-t border-[#26221E] text-xs text-[#A39B8F] mb-6">
                          <div className="mb-1 text-[#E2DCD3]">Olfactory Notes:</div>
                          <div>{product.notes}</div>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-baseline justify-between mb-4 pt-3 border-t border-[#26221E]">
                          <span className="text-xs font-mono text-[#A39B8F]">{product.volume}</span>
                          <span className="text-base font-mono font-semibold tabular-nums text-[#F5F2EB]">
                            ${product.price}
                          </span>
                        </div>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateApothecaryQuantity(product.id, 1)}
                            className="w-full py-2.5 px-4 text-xs font-semibold border border-[#36302A] text-[#F5F2EB] rounded hover:border-[#C89D54] hover:text-[#C89D54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            Add to Chair Pickup
                          </button>
                        ) : (
                          <div className="flex items-center justify-between border border-[#C89D54] bg-[#C89D54]/10 rounded px-3 py-1.5">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${product.name}`}
                              onClick={() => updateApothecaryQuantity(product.id, -1)}
                              className="p-1 text-[#F5F2EB] hover:text-[#C89D54] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-mono font-semibold tabular-nums text-[#F5F2EB] whitespace-nowrap">
                              {qty} in Bag
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${product.name}`}
                              onClick={() => updateApothecaryQuantity(product.id, 1)}
                              className="p-1 text-[#F5F2EB] hover:text-[#C89D54] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================================
            5. INTERACTIVE CHAIR RESERVATION STUDIO (#booking)
        ===================================================================== */}
        <section id="booking" className="py-16 lg:py-24 bg-[#100E0C]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-2 text-xs text-[#A39B8F] mb-3">
                <span>Direct Chair Reservation</span>
                <span aria-hidden="true">·</span>
                <span>No Prepayment Required · Pay In Studio After Ritual</span>
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-semibold tracking-tight text-[#F5F2EB] text-balance mb-3">
                Reserve Your Chair &amp; Ritual Dossier
              </h2>
              <p className="text-sm lg:text-base text-[#B8B0A4]">
                Configure your service, master barber, date, and complimentary lounge pour below.
                Immediate confirmation with calendar invite download.
              </p>
            </div>

            {bookingConfirmation ? (
              /* Confirmed Reservation Dossier State */
              <div className="p-8 lg:p-10 bg-[#141210] border border-[#C89D54] rounded-lg max-w-4xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#26221E]">
                  <div>
                    <div className="text-xs font-mono text-[#C89D54] mb-1">
                      CHAIR RESERVATION CONFIRMED · REF #{bookingConfirmation.referenceCode}
                    </div>
                    <h3 className="font-display text-2xl lg:text-3xl font-semibold text-[#F5F2EB]">
                      We Look Forward to Welcoming You, {bookingConfirmation.clientName}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={handleDownloadCalendarInvite}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#C89D54] text-[#0C0B0A] rounded hover:bg-[#D5AD68] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer self-start"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Calendar (.ics)</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-xs text-[#A39B8F] block">Selected Service</span>
                      <span className="font-semibold text-[#F5F2EB]">
                        {bookingConfirmation.serviceTitle} ({bookingConfirmation.serviceDuration}{' '}
                        Min)
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[#A39B8F] block">Assigned Master Barber</span>
                      <span className="font-medium text-[#F5F2EB]">
                        {bookingConfirmation.barberName} · {bookingConfirmation.barberChair}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[#A39B8F] block">Date &amp; Arrival Time</span>
                      <span className="font-mono tabular-nums text-[#C89D54]">
                        {bookingConfirmation.dateLabel} at {bookingConfirmation.timeSlot} EST
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[#A39B8F] block">Complimentary Lounge Pour</span>
                      <span className="text-[#F5F2EB]">{bookingConfirmation.loungePour}</span>
                    </div>
                  </div>

                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="text-xs text-[#A39B8F] block">Studio Location</span>
                      <span className="text-[#F5F2EB]">
                        412 Crosby Street, SoHo, New York, NY 10012
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[#A39B8F] block">Client Dossier Contact</span>
                      <span className="font-mono text-xs text-[#F5F2EB]">
                        {bookingConfirmation.clientEmail} · {bookingConfirmation.clientPhone}
                      </span>
                    </div>
                    {bookingConfirmation.apothecaryItems.length > 0 && (
                      <div>
                        <span className="text-xs text-[#A39B8F] block">
                          Reserved Apothecary Pickup
                        </span>
                        <ul className="text-xs text-[#E2DCD3] space-y-1 mt-1 font-mono tabular-nums">
                          {bookingConfirmation.apothecaryItems.map((item) => (
                            <li key={item.name}>
                              {item.quantity}x {item.name} (${item.price * item.quantity})
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    <div className="pt-2 border-t border-[#26221E] flex items-baseline justify-between">
                      <span className="text-xs text-[#A39B8F]">
                        Estimated Total (Due In Studio)
                      </span>
                      <span className="font-mono text-xl font-semibold tabular-nums text-[#F5F2EB]">
                        ${bookingConfirmation.totalAmount}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#26221E]">
                  <p className="text-xs text-[#A39B8F]">
                    Need to reschedule? Modify up to 4 hours prior to your chair time with zero
                    cancellation fee.
                  </p>
                  <button
                    type="button"
                    onClick={() => setBookingConfirmation(null)}
                    className="px-4 py-2 text-xs font-medium border border-[#36302A] text-[#F5F2EB] rounded hover:border-[#C89D54] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Modify Reservation
                  </button>
                </div>
              </div>
            ) : (
              /* Interactive 2-Column Configuration Form & Live Dossier Summary */
              <form
                onSubmit={handleBookingSubmit}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Left 8 Columns: Interactive Configuration Steps */}
                <div className="lg:col-span-8 space-y-10">
                  {/* Step 1: Select Ritual */}
                  <div>
                    <div className="text-xs font-mono text-[#C89D54] mb-2">
                      01. SELECT GROOMING RITUAL
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {BARBER_SERVICES.map((srv) => {
                        const isSelected = selectedServiceId === srv.id;
                        return (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => setSelectedServiceId(srv.id)}
                            className={`p-4 text-left rounded-lg border transition-colors duration-150 cursor-pointer flex flex-col justify-between ${
                              isSelected
                                ? 'border-[#C89D54] bg-[#181512]'
                                : 'border-[#26221E] bg-[#141210] hover:border-[#3A342E]'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2 mb-1.5">
                              <span className="text-sm font-semibold text-[#F5F2EB]">
                                {srv.title}
                              </span>
                              <span className="font-mono text-sm font-semibold tabular-nums text-[#C89D54] shrink-0">
                                ${srv.price}
                              </span>
                            </div>
                            <div className="text-xs text-[#A39B8F] font-mono tabular-nums">
                              {srv.durationMinutes} Minutes · {srv.categoryLabel}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 2: Select Master Barber */}
                  <div>
                    <div className="text-xs font-mono text-[#C89D54] mb-2">
                      02. ASSIGN MASTER BARBER
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {MASTER_BARBERS.map((barber) => {
                        const isSelected = selectedBarberId === barber.id;
                        return (
                          <button
                            key={barber.id}
                            type="button"
                            onClick={() => setSelectedBarberId(barber.id)}
                            className={`p-4 text-left rounded-lg border transition-colors duration-150 cursor-pointer ${
                              isSelected
                                ? 'border-[#C89D54] bg-[#181512]'
                                : 'border-[#26221E] bg-[#141210] hover:border-[#3A342E]'
                            }`}
                          >
                            <div className="text-xs font-mono text-[#C89D54] mb-1">
                              {barber.chairNumber}
                            </div>
                            <div className="text-sm font-semibold text-[#F5F2EB] mb-0.5">
                              {barber.name}
                            </div>
                            <div className="text-xs text-[#A39B8F]">{barber.role}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 3: Select Date & Time Slot */}
                  <div>
                    <div className="text-xs font-mono text-[#C89D54] mb-2">
                      03. SELECT DATE &amp; CHAIR TIME (EST)
                    </div>

                    {/* Date Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-4">
                      {UPCOMING_DATES.map((dateObj) => {
                        const isSelected = selectedDateId === dateObj.id;
                        return (
                          <button
                            key={dateObj.id}
                            type="button"
                            onClick={() => setSelectedDateId(dateObj.id)}
                            className={`py-2.5 px-3 text-center rounded border text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'border-[#C89D54] bg-[#C89D54] text-[#0C0B0A] font-semibold'
                                : 'border-[#26221E] bg-[#141210] text-[#E2DCD3] hover:border-[#3A342E]'
                            }`}
                          >
                            {dateObj.label}
                          </button>
                        );
                      })}
                    </div>

                    {/* Tabular Time Slot Grid */}
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                      {AVAILABLE_TIME_SLOTS.map((slot) => {
                        const isSelected = selectedTimeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedTimeSlot(slot)}
                            className={`py-2.5 px-2 text-center font-mono text-xs tabular-nums rounded border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'border-[#C89D54] bg-[#C89D54]/20 text-[#F5F2EB] font-semibold'
                                : 'border-[#26221E] bg-[#141210] text-[#A39B8F] hover:text-[#F5F2EB]'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step 4: Complimentary Lounge Pour & Client Contact Details */}
                  <div className="space-y-6 pt-4 border-t border-[#26221E]">
                    <div>
                      <label className="block text-xs font-mono text-[#C89D54] mb-2">
                        04. COMPLIMENTARY LOUNGE POUR UPON ARRIVAL
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {LOUNGE_POURS.map((pour) => {
                          const isSelected = selectedLoungePour === pour;
                          return (
                            <button
                              key={pour}
                              type="button"
                              onClick={() => setSelectedLoungePour(pour)}
                              className={`py-2.5 px-3.5 text-left text-xs rounded border transition-colors duration-150 cursor-pointer flex items-center justify-between ${
                                isSelected
                                  ? 'border-[#C89D54] bg-[#181512] text-[#F5F2EB] font-medium'
                                  : 'border-[#26221E] bg-[#141210] text-[#A39B8F] hover:text-[#F5F2EB]'
                              }`}
                            >
                              <span className="truncate">{pour}</span>
                              {isSelected && <Check className="w-3.5 h-3.5 text-[#C89D54] shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div>
                        <label
                          htmlFor="client-name"
                          className="block text-xs font-medium text-[#E2DCD3] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Julian Mercer"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2E2924] rounded text-[#F5F2EB] placeholder:text-[#6E665C] focus:outline-none focus:border-[#C89D54]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="client-email"
                          className="block text-xs font-medium text-[#E2DCD3] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="julian@mercer.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2E2924] rounded text-[#F5F2EB] placeholder:text-[#6E665C] focus:outline-none focus:border-[#C89D54]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="client-phone"
                          className="block text-xs font-medium text-[#E2DCD3] mb-1.5"
                        >
                          Mobile Phone *
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          required
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="(212) 555-0194"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2E2924] rounded text-[#F5F2EB] placeholder:text-[#6E665C] focus:outline-none focus:border-[#C89D54]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="client-notes"
                        className="block text-xs font-medium text-[#E2DCD3] mb-1.5"
                      >
                        Growth Direction or Styling Notes (Optional)
                      </label>
                      <input
                        id="client-notes"
                        type="text"
                        value={clientNotes}
                        onChange={(e) => setClientNotes(e.target.value)}
                        placeholder="e.g., Cowlick on right crown, keep natural side part length on top"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#141210] border border-[#2E2924] rounded text-[#F5F2EB] placeholder:text-[#6E665C] focus:outline-none focus:border-[#C89D54]"
                      />
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="p-3.5 rounded bg-[#2A1614] border border-[#7F2D26] text-xs text-[#F7C6C2]"
                      >
                        {formError}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right 4 Columns: Contiguous Chair Reservation Ledger Summary */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 p-6 bg-[#141210] border border-[#26221E] rounded-lg">
                  <div className="text-xs font-mono text-[#C89D54] mb-1">
                    CHAIR RESERVATION DOSSIER
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F2EB] pb-4 mb-4 border-b border-[#26221E]">
                    412 Crosby Street, SoHo
                  </h3>

                  <div className="space-y-3.5 text-sm mb-6">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-xs text-[#A39B8F]">Selected Ritual</div>
                        <div className="font-medium text-[#F5F2EB]">{selectedService.title}</div>
                        <div className="text-xs font-mono tabular-nums text-[#A39B8F]">
                          {selectedService.durationMinutes} Minutes
                        </div>
                      </div>
                      <span className="font-mono font-semibold tabular-nums text-[#F5F2EB]">
                        ${selectedService.price}
                      </span>
                    </div>

                    <div className="pt-3 border-t border-[#26221E] flex items-center justify-between">
                      <span className="text-xs text-[#A39B8F]">Master Barber</span>
                      <span className="text-xs font-medium text-[#F5F2EB]">
                        {selectedBarber.name} ({selectedBarber.chairNumber})
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#A39B8F]">Date &amp; Time</span>
                      <span className="text-xs font-mono tabular-nums text-[#C89D54]">
                        {selectedDate.label} · {selectedTimeSlot}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#A39B8F]">Lounge Pour</span>
                      <span className="text-xs text-[#E2DCD3]">{selectedLoungePour}</span>
                    </div>

                    {selectedApothecaryItems.length > 0 && (
                      <div className="pt-3 border-t border-[#26221E] space-y-2">
                        <div className="text-xs text-[#A39B8F]">Apothecary Pickup Add-Ons</div>
                        {selectedApothecaryItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-center justify-between text-xs font-mono tabular-nums"
                          >
                            <span className="text-[#E2DCD3] truncate max-w-[200px]">
                              {item.quantity}x {item.name}
                            </span>
                            <span className="text-[#F5F2EB]">${item.price * item.quantity}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 mb-6 border-t border-[#26221E] flex items-baseline justify-between">
                    <div>
                      <div className="text-xs text-[#A39B8F]">Total Due In Studio</div>
                      <div className="text-[11px] text-[#6E665C]">
                        Includes Complimentary Pour &amp; Hot Towel Finish
                      </div>
                    </div>
                    <span className="font-mono text-2xl font-semibold tabular-nums text-[#F5F2EB]">
                      ${totalCombinedOrder}
                    </span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-5 text-xs font-semibold tracking-wide bg-[#C89D54] text-[#0C0B0A] rounded hover:bg-[#D5AD68] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Confirm Chair Reservation
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>
      </main>

      {/* =====================================================================
          6. QUIET ARCHITECTURAL FOOTER (No fake telemetry tickers)
      ===================================================================== */}
      <footer className="bg-[#0C0B0A] border-t border-[#26221E] py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="font-display text-lg font-semibold text-[#F5F2EB] mb-1">
              Aurum &amp; Blade
            </div>
            <div className="text-xs text-[#A39B8F] flex flex-wrap items-center gap-2">
              <span>412 Crosby Street, SoHo, New York, NY 10012</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">(212) 555-0148</span>
              <span aria-hidden="true">·</span>
              <span>Mon – Sun 09:00 – 20:00</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-[#A39B8F]">
            <a href="#services" className="hover:text-[#F5F2EB] transition-colors whitespace-nowrap">
              Service Menu
            </a>
            <a href="#barbers" className="hover:text-[#F5F2EB] transition-colors whitespace-nowrap">
              Master Barbers
            </a>
            <a href="#ledger" className="hover:text-[#F5F2EB] transition-colors whitespace-nowrap">
              Client Ledger
            </a>
            <a
              href="#apothecary"
              className="hover:text-[#F5F2EB] transition-colors whitespace-nowrap"
            >
              Apothecary
            </a>
            <a href="#booking" className="hover:text-[#F5F2EB] transition-colors whitespace-nowrap">
              Reserve Chair
            </a>
          </div>

          <div className="text-xs text-[#6E665C] whitespace-nowrap">
            © {new Date().getFullYear()} Aurum &amp; Blade Grooming House LLC.
          </div>
        </div>
      </footer>

      {/* =====================================================================
          SLIDE-OVER APOTHECARY PICKUP BAG DRAWER
      ===================================================================== */}
      {isBagDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Apothecary Pickup Bag"
          className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
        >
          <div className="w-full max-w-md bg-[#141210] border-l border-[#26221E] h-full flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#26221E]">
                <div>
                  <div className="text-xs font-mono text-[#C89D54]">IN-STUDIO PICKUP BAG</div>
                  <h3 className="font-display text-xl font-semibold text-[#F5F2EB]">
                    Small-Batch Apothecary
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsBagDrawerOpen(false)}
                  aria-label="Close Apothecary Bag"
                  className="p-2 text-[#A39B8F] hover:text-[#F5F2EB] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {selectedApothecaryItems.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm text-[#A39B8F] mb-4">
                    Your in-studio apothecary pickup bag is currently empty.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsBagDrawerOpen(false);
                      scrollToSection('apothecary');
                    }}
                    className="px-4 py-2 text-xs font-semibold border border-[#36302A] text-[#F5F2EB] rounded hover:border-[#C89D54] cursor-pointer"
                  >
                    Browse Formulations
                  </button>
                </div>
              ) : (
                <div className="divide-y divide-[#26221E]">
                  {selectedApothecaryItems.map((item) => (
                    <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-xs font-mono text-[#C89D54]">{item.code}</div>
                        <div className="text-sm font-medium text-[#F5F2EB]">{item.name}</div>
                        <div className="text-xs font-mono tabular-nums text-[#A39B8F]">
                          ${item.price} each · {item.volume}
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => updateApothecaryQuantity(item.id, -1)}
                          className="p-1.5 border border-[#2E2924] rounded text-[#F5F2EB] hover:border-[#C89D54] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-xs tabular-nums w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateApothecaryQuantity(item.id, 1)}
                          className="p-1.5 border border-[#2E2924] rounded text-[#F5F2EB] hover:border-[#C89D54] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#26221E]">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-xs text-[#A39B8F]">Apothecary Subtotal</span>
                <span className="font-mono text-lg font-semibold tabular-nums text-[#F5F2EB]">
                  ${apothecarySubtotal}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsBagDrawerOpen(false);
                  scrollToSection('booking');
                }}
                className="w-full py-3 px-4 text-xs font-semibold bg-[#C89D54] text-[#0C0B0A] rounded hover:bg-[#D5AD68] transition-colors cursor-pointer whitespace-nowrap"
              >
                Include with Chair Reservation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
