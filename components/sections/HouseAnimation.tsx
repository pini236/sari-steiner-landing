'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

// Assembly phases:
// 1. Foundation slides up from below
// 2. Left wall slides in from left, right wall from right
// 3. Back wall fades in
// 4. Roof descends from above
// 5. Interior furniture fades in one by one
// 6. Warm glow fills the interior

export function HouseAnimation() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const timers = [
      setTimeout(() => setPhase(1), 200),   // foundation
      setTimeout(() => setPhase(2), 900),   // walls
      setTimeout(() => setPhase(3), 1800),  // back wall + roof
      setTimeout(() => setPhase(4), 2600),  // furniture starts
      setTimeout(() => setPhase(5), 3400),  // more furniture
      setTimeout(() => setPhase(6), 4200),  // final glow + details
    ];

    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-cream py-32 md:py-48 overflow-hidden"
    >
      {/* Section divider */}
      <div className="absolute top-0 left-[10%] right-[10%] section-divider" />

      {/* Background decorative text */}
      <div className="absolute top-[10%] left-[5%] font-serif text-[12rem] text-charcoal/[0.015] pointer-events-none select-none leading-none">
        HOME
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-8 md:px-16">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 1 }}
            className="text-[10px] tracking-elegant text-charcoal-muted mb-4 font-sans"
          >
            WHERE VISION BECOMES HOME
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-charcoal leading-[1.1]"
          >
            Building <span className="italic">Dreams</span>
          </motion.h2>
        </div>

        {/* House animation container */}
        <div className="flex justify-center">
          <div className="relative w-[340px] md:w-[520px] lg:w-[640px] h-[300px] md:h-[440px] lg:h-[520px]">

            <svg
              viewBox="0 0 640 520"
              className="w-full h-full"
              fill="none"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* ===== FOUNDATION ===== */}
              <motion.g
                initial={{ opacity: 0, y: 40 }}
                animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                {/* Ground line */}
                <line x1="40" y1="440" x2="600" y2="440" stroke="#3D3D3D" strokeWidth="2" />
                {/* Foundation base */}
                <rect x="100" y="430" width="440" height="10" fill="#3D3D3D" fillOpacity="0.08" stroke="#3D3D3D" strokeWidth="1" />
                {/* Steps */}
                <rect x="270" y="440" width="100" height="8" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                <rect x="280" y="448" width="80" height="6" fill="none" stroke="#3D3D3D" strokeWidth="1" />
              </motion.g>

              {/* ===== LEFT WALL ===== */}
              <motion.g
                initial={{ opacity: 0, x: -120 }}
                animate={phase >= 2 ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              >
                <line x1="100" y1="140" x2="100" y2="430" stroke="#3D3D3D" strokeWidth="2" />
                {/* Left wall surface */}
                <rect x="100" y="140" width="20" height="290" fill="#3D3D3D" fillOpacity="0.03" />
                {/* Window on left wall */}
                <rect x="130" y="220" width="70" height="90" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <line x1="165" y1="220" x2="165" y2="310" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="130" y1="265" x2="200" y2="265" stroke="#3D3D3D" strokeWidth="1" />
                {/* Window sill */}
                <line x1="125" y1="312" x2="205" y2="312" stroke="#3D3D3D" strokeWidth="1.5" />
              </motion.g>

              {/* ===== RIGHT WALL ===== */}
              <motion.g
                initial={{ opacity: 0, x: 120 }}
                animate={phase >= 2 ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              >
                <line x1="540" y1="140" x2="540" y2="430" stroke="#3D3D3D" strokeWidth="2" />
                {/* Right wall surface */}
                <rect x="520" y="140" width="20" height="290" fill="#3D3D3D" fillOpacity="0.03" />
                {/* Window on right wall */}
                <rect x="440" y="220" width="70" height="90" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <line x1="475" y1="220" x2="475" y2="310" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="440" y1="265" x2="510" y2="265" stroke="#3D3D3D" strokeWidth="1" />
                {/* Window sill */}
                <line x1="435" y1="312" x2="515" y2="312" stroke="#3D3D3D" strokeWidth="1.5" />
              </motion.g>

              {/* ===== BACK WALL + DOOR ===== */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={phase >= 3 ? { opacity: 1 } : {}}
                transition={{ duration: 1.2, ease: 'easeOut' }}
              >
                {/* Back wall top line */}
                <line x1="100" y1="140" x2="540" y2="140" stroke="#3D3D3D" strokeWidth="1.5" />
                {/* Wainscoting line */}
                <line x1="100" y1="340" x2="540" y2="340" stroke="#3D3D3D" strokeWidth="0.5" strokeDasharray="4 3" />
                {/* Front door — arched */}
                <path d="M290 430 L290 270 Q320 230 350 270 L350 430" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <line x1="320" y1="270" x2="320" y2="430" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Door handles */}
                <circle cx="310" cy="360" r="2.5" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                <circle cx="330" cy="360" r="2.5" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Transom fan */}
                <path d="M297 270 Q320 245 343 270" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

              {/* ===== ROOF ===== */}
              <motion.g
                initial={{ opacity: 0, y: -80 }}
                animate={phase >= 3 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              >
                {/* Main roof triangle */}
                <path d="M70 140 L320 30 L570 140" fill="none" stroke="#3D3D3D" strokeWidth="2" />
                {/* Roof thickness */}
                <path d="M80 145 L320 40 L560 145" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Roof fill */}
                <path d="M75 142 L320 35 L565 142" fill="#3D3D3D" fillOpacity="0.04" />
                {/* Chimney */}
                <rect x="430" y="55" width="25" height="55" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <rect x="426" y="50" width="33" height="8" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Smoke wisps */}
                <motion.path
                  d="M443 50 Q440 40 445 30 Q448 20 443 10"
                  fill="none"
                  stroke="#3D3D3D"
                  strokeWidth="0.75"
                  initial={{ opacity: 0, pathLength: 0 }}
                  animate={phase >= 5 ? { opacity: 0.4, pathLength: 1 } : {}}
                  transition={{ duration: 2, ease: 'easeOut' }}
                />
                {/* Attic window — round */}
                <circle cx="320" cy="100" r="20" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <line x1="320" y1="80" x2="320" y2="120" stroke="#3D3D3D" strokeWidth="0.75" />
                <line x1="300" y1="100" x2="340" y2="100" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

              {/* ===== INTERIOR — LIVING ROOM LEFT ===== */}
              <motion.g
                initial={{ opacity: 0, y: 15 }}
                animate={phase >= 4 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1, ease: 'easeOut' }}
              >
                {/* Sofa */}
                <path d="M130 390 L130 370 Q130 360 140 360 L240 360 Q250 360 250 370 L250 390" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                {/* Sofa back */}
                <path d="M130 365 Q135 345 145 345 L235 345 Q245 345 250 365" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Sofa cushion lines */}
                <line x1="160" y1="360" x2="160" y2="375" stroke="#3D3D3D" strokeWidth="0.5" />
                <line x1="190" y1="360" x2="190" y2="375" stroke="#3D3D3D" strokeWidth="0.5" />
                <line x1="220" y1="360" x2="220" y2="375" stroke="#3D3D3D" strokeWidth="0.5" />
                {/* Sofa legs */}
                <line x1="135" y1="390" x2="135" y2="400" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="245" y1="390" x2="245" y2="400" stroke="#3D3D3D" strokeWidth="1" />
                {/* Sofa pillows */}
                <path d="M138 358 Q150 350 162 358" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M218 358 Q230 350 242 358" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

              {/* ===== COFFEE TABLE ===== */}
              <motion.g
                initial={{ opacity: 0, scale: 0.8 }}
                animate={phase >= 4 ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                style={{ transformOrigin: '285px 420px' }}
              >
                {/* Table top */}
                <rect x="260" y="400" width="50" height="4" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Table legs */}
                <line x1="265" y1="404" x2="265" y2="425" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="305" y1="404" x2="305" y2="425" stroke="#3D3D3D" strokeWidth="1" />
                {/* Book on table */}
                <rect x="272" y="395" width="16" height="5" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Cup */}
                <path d="M293 396 L295 400 L300 400 L302 396" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

              {/* ===== FLOOR LAMP (LEFT) ===== */}
              <motion.g
                initial={{ opacity: 0, y: 10 }}
                animate={phase >= 5 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut' }}
              >
                <line x1="118" y1="300" x2="118" y2="430" stroke="#3D3D3D" strokeWidth="1" />
                {/* Lamp shade */}
                <path d="M105 300 Q105 290 118 285 Q131 290 131 300" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Lamp base */}
                <line x1="112" y1="430" x2="124" y2="430" stroke="#3D3D3D" strokeWidth="1.5" />
                {/* Light glow */}
                <motion.circle
                  cx="118" cy="310"
                  r="25"
                  fill="#C4A97D"
                  initial={{ opacity: 0 }}
                  animate={phase >= 6 ? { opacity: 0.06 } : {}}
                  transition={{ duration: 1.5 }}
                />
              </motion.g>

              {/* ===== BOOKSHELF (RIGHT AREA) ===== */}
              <motion.g
                initial={{ opacity: 0, x: 20 }}
                animate={phase >= 4 ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
              >
                {/* Shelf frame */}
                <rect x="400" y="170" width="80" height="200" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                {/* Shelves */}
                <line x1="400" y1="220" x2="480" y2="220" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="400" y1="270" x2="480" y2="270" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="400" y1="320" x2="480" y2="320" stroke="#3D3D3D" strokeWidth="1" />
                {/* Books — varied heights on shelf 1 */}
                <rect x="405" y="180" width="8" height="38" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="415" y="185" width="6" height="33" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="423" y="178" width="9" height="40" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="434" y="188" width="7" height="30" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="443" y="182" width="8" height="36" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="455" y="192" width="10" height="26" fill="#3D3D3D" fillOpacity="0.05" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="467" y="184" width="7" height="34" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Decorative objects on shelf 2 */}
                <circle cx="420" cy="252" r="8" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Small vase */}
                <path d="M450 268 Q448 255 452 248 Q456 248 460 255 Q458 268 450 268" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M455 248 L455 240" stroke="#3D3D3D" strokeWidth="0.5" />
                <path d="M455 243 Q450 240 448 243" fill="none" stroke="#3D3D3D" strokeWidth="0.5" />
                {/* Books on shelf 3 — horizontal stack */}
                <rect x="405" y="278" width="30" height="6" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="405" y="285" width="25" height="5" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="405" y="291" width="32" height="6" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Photo frame on shelf 3 */}
                <rect x="455" y="280" width="18" height="22" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="458" y="283" width="12" height="16" fill="none" stroke="#3D3D3D" strokeWidth="0.5" />
                {/* Plants/objects on shelf 4 */}
                <path d="M415 368 Q410 350 418 340 Q420 348 415 355 Q425 345 430 335 Q428 348 420 360 Q430 355 435 340 Q435 352 425 365 L420 368" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M410 368 L430 368" stroke="#3D3D3D" strokeWidth="0.75" />
                <rect x="408" y="368" width="25" height="5" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

              {/* ===== DINING TABLE (RIGHT) ===== */}
              <motion.g
                initial={{ opacity: 0, y: 15 }}
                animate={phase >= 5 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
              >
                {/* Table */}
                <rect x="380" y="395" width="100" height="4" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <line x1="390" y1="399" x2="390" y2="430" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="470" y1="399" x2="470" y2="430" stroke="#3D3D3D" strokeWidth="1" />
                {/* Chair left */}
                <path d="M370 430 L370 405 Q370 398 378 398 L385 398 Q390 398 390 405 L390 430" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                <path d="M372 402 Q376 390 380 390 Q384 390 388 402" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Chair right */}
                <path d="M470 430 L470 405 Q470 398 478 398 L485 398 Q490 398 490 405 L490 430" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                <path d="M472 402 Q476 390 480 390 Q484 390 488 402" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Plate & glass on table */}
                <ellipse cx="420" cy="393" rx="10" ry="3" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <ellipse cx="450" cy="393" rx="10" ry="3" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Centerpiece */}
                <path d="M433 395 L433 385 M430 388 L436 388" fill="none" stroke="#3D3D3D" strokeWidth="0.5" />
              </motion.g>

              {/* ===== WALL ART ===== */}
              <motion.g
                initial={{ opacity: 0, scale: 0.9 }}
                animate={phase >= 5 ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                style={{ transformOrigin: '200px 200px' }}
              >
                {/* Large framed artwork */}
                <rect x="155" y="170" width="90" height="65" fill="none" stroke="#3D3D3D" strokeWidth="1.5" />
                <rect x="161" y="176" width="78" height="53" fill="none" stroke="#3D3D3D" strokeWidth="0.5" />
                {/* Abstract landscape inside */}
                <path d="M165 215 Q185 195 200 210 Q215 195 235 215" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <circle cx="225" cy="188" r="5" fill="none" stroke="#3D3D3D" strokeWidth="0.5" />
              </motion.g>

              {/* ===== PENDANT LIGHTS ===== */}
              <motion.g
                initial={{ opacity: 0, y: -20 }}
                animate={phase >= 5 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.4 }}
              >
                {/* Light 1 */}
                <line x1="220" y1="140" x2="220" y2="175" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M210 175 Q210 182 215 187 L225 187 Q230 182 230 175 Q225 172 220 172 Q215 172 210 175" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                {/* Light 2 */}
                <line x1="400" y1="140" x2="400" y2="165" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M390 165 Q390 172 395 177 L405 177 Q410 172 410 165 Q405 162 400 162 Q395 162 390 165" fill="none" stroke="#3D3D3D" strokeWidth="1" />
              </motion.g>

              {/* ===== INDOOR PLANT (RIGHT CORNER) ===== */}
              <motion.g
                initial={{ opacity: 0, y: 15 }}
                animate={phase >= 5 ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.5 }}
              >
                {/* Large plant pot */}
                <path d="M505 430 L510 395 L530 395 L535 430" fill="none" stroke="#3D3D3D" strokeWidth="1" />
                <line x1="507" y1="395" x2="533" y2="395" stroke="#3D3D3D" strokeWidth="1" />
                {/* Large leaves */}
                <path d="M520 395 L520 355" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M520 380 Q505 370 500 375 Q505 385 520 382" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M520 370 Q540 360 545 365 Q538 375 520 372" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M520 362 Q508 348 503 352 Q508 362 520 365" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M520 355 Q535 342 540 348 Q533 358 520 358" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                <path d="M520 355 Q515 340 520 335 Q525 340 520 355" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

              {/* ===== RUG ===== */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={phase >= 4 ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 }}
              >
                <ellipse cx="230" cy="420" rx="70" ry="12" fill="none" stroke="#3D3D3D" strokeWidth="0.75" strokeDasharray="3 2" />
              </motion.g>

              {/* ===== WARM INTERIOR GLOW ===== */}
              <motion.rect
                x="105" y="145" width="430" height="280"
                fill="#C4A97D"
                initial={{ opacity: 0 }}
                animate={phase >= 6 ? { opacity: 0.035 } : {}}
                transition={{ duration: 2, ease: 'easeOut' }}
              />

              {/* ===== WINDOW LIGHT RAYS ===== */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={phase >= 6 ? { opacity: 1 } : {}}
                transition={{ duration: 2 }}
              >
                <path d="M130 220 L180 350 L200 350 L200 310" fill="#C4A97D" fillOpacity="0.04" />
                <path d="M510 220 L460 350 L440 350 L440 310" fill="#C4A97D" fillOpacity="0.04" />
              </motion.g>

              {/* ===== CAT SILHOUETTE ===== */}
              <motion.g
                initial={{ opacity: 0 }}
                animate={phase >= 6 ? { opacity: 0.6 } : {}}
                transition={{ duration: 1, delay: 0.8 }}
              >
                <path d="M255 425 Q255 418 260 415 L260 408 L263 412 L267 408 L267 415 Q272 418 272 425" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
                {/* Tail */}
                <path d="M255 423 Q248 418 245 422" fill="none" stroke="#3D3D3D" strokeWidth="0.75" />
              </motion.g>

            </svg>

            {/* Phase labels that appear subtly */}
            <div className="absolute -bottom-16 left-0 right-0 flex justify-center gap-8 md:gap-12">
              {['Foundation', 'Walls', 'Structure', 'Living', 'Details', 'Home'].map((label, i) => (
                <motion.span
                  key={label}
                  initial={{ opacity: 0 }}
                  animate={phase >= i + 1 ? { opacity: 1 } : { opacity: 0.15 }}
                  transition={{ duration: 0.5 }}
                  className={`text-[9px] md:text-[10px] tracking-elegant font-sans ${
                    phase >= i + 1 ? 'text-charcoal' : 'text-charcoal/20'
                  }`}
                >
                  {label}
                </motion.span>
              ))}
            </div>

            {/* Progress dots */}
            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {[1, 2, 3, 4, 5, 6].map((p) => (
                <motion.div
                  key={p}
                  className="w-1.5 h-1.5 rounded-full"
                  initial={{ backgroundColor: 'rgba(61,61,61,0.1)' }}
                  animate={phase >= p
                    ? { backgroundColor: 'rgba(61,61,61,0.5)', scale: 1.2 }
                    : { backgroundColor: 'rgba(61,61,61,0.1)', scale: 1 }
                  }
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom quote */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={phase >= 6 ? { opacity: 1 } : {}}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="text-center mt-28"
        >
          <p className="font-serif text-xl md:text-2xl italic text-charcoal-light max-w-md mx-auto">
            Every space begins as a vision — we bring it to life, piece by piece.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
