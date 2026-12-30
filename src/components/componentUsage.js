/**
 * Hand-written "How to use" snippets, one per registry slug.
 *
 * These replace the old auto-generated fallback, which derived the import from
 * the gallery title and so produced code that does not run: the charts all live
 * in one GraphKit.tsx and are named exports, Health Stack's file is
 * HealthStackV2.tsx, Dither/Liquid Effort both come out of ThinkingEffort.tsx,
 * Receipt Printer's default export is the demo screen rather than the printer,
 * and the backgrounds sit under ui/backgrounds/. Every snippet below imports
 * exactly what `flawik add <slug>` writes into src/components/ui.
 */
export const componentUsage = {
  // ── Animated Backgrounds ─────────────────────────────────────────────────
  'soft-aurora': `import SoftAuroraShowcase from "@/components/ui/SoftAuroraShowcase";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <SoftAuroraShowcase />
    </section>
  );
}`,
  'particle-wave': `import ParticleWaveShowcase from "@/components/ui/ParticleWaveShowcase";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <ParticleWaveShowcase />
    </section>
  );
}`,
  'hyperspeed-warp': `import HyperspeedWarpShowcase from "@/components/ui/HyperspeedWarpShowcase";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <HyperspeedWarpShowcase />
    </section>
  );
}`,
  'refracted-beams': `import RefractedBeamsShowcase from "@/components/ui/RefractedBeamsShowcase";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <RefractedBeamsShowcase />
    </section>
  );
}`,
  'pixel-snow-background': `import PixelSnow from "@/components/ui/backgrounds/PixelSnow";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-[#0b1020]">
      <PixelSnow color="#ffffff" density={0.5} speed={1.2} wind={0.4} interactive />
      <div className="relative z-10 grid h-full place-items-center text-white">
        Winter release
      </div>
    </section>
  );
}

// The showcase file that ships beside it is the full demo:
// import PixelSnowBackgroundShowcase from "@/components/ui/PixelSnowBackgroundShowcase";`,
  'gradient-wave-background': `import GradientWaveBackground from "@/components/ui/backgrounds/GradientWaveBackground";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <GradientWaveBackground
        deepColor="#0a0812"
        midColor="#171421"
        lineColor="#e6def2"
        edgeColor="#7a6b9e"
        speed={0.4}
      />
    </section>
  );
}`,
  'pixel-cloud-background': `import PixelCloud from "@/components/ui/backgrounds/PixelCloud";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">
      <PixelCloud
        cloudColor="#fbf8f2"
        skyTopColor="#3876ba"
        skyBottomColor="#8cbfe8"
        count={6}
        pixelSize={6}
      />
    </section>
  );
}`,

  // ── Buttons ──────────────────────────────────────────────────────────────
  'gloss-button': `import { GlossButton } from "@/components/ui/GlossButtonShowcase";

export default function Example() {
  return <GlossButton onClick={() => alert("Purr")}>Pet the cat</GlossButton>;
}`,
  'book-a-call-button': `import BookACallButton from "@/components/ui/BookACallButton";

export default function Example() {
  return (
    <BookACallButton
      avatarSrc="/avatar.jpg"
      theme="auto"
      onBook={() => window.open("https://cal.com/you/30min", "_blank")}
    />
  );
}`,
  'copy-code-button': `import { CopyCodeButton } from "@/components/ui/CopyCodeButton";

export default function Example() {
  return <CopyCodeButton code="B3E45S7T" />;
}`,
  'duration-book-call-button': `import { DurationBookCallButton } from "@/components/ui/DurationBookCallButton";

export default function Example() {
  return (
    <DurationBookCallButton
      initialDuration={30}
      theme="auto"
      onBook={(minutes) => console.log("booking", minutes, "minutes")}
    />
  );
}`,
  'pill-hover': `import PillHover from "@/components/ui/PillHover";

export default function Example() {
  return <PillHover label="View components" onClick={() => {}} />;
}`,

  // ── Toggles ──────────────────────────────────────────────────────────────
  'liquid-color-picker': `import LiquidColorPicker from "@/components/ui/LiquidColorPicker";

export default function Example() {
  return (
    <LiquidColorPicker
      defaultColor="#8054F6"
      onChange={(hex) => document.documentElement.style.setProperty("--accent", hex)}
    />
  );
}`,
  'theme-sweep-toggle': `"use client";

import { useState } from "react";
import ThemeSweepToggle from "@/components/ui/ThemeSweepToggle";

export default function Example() {
  const [dark, setDark] = useState(false);

  return (
    <ThemeSweepToggle
      value={dark}
      duration={1500}
      onChange={(next) => {
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
      }}
    />
  );
}`,
  'dither-theme-toggle': `"use client";

import { useState } from "react";
import DitherThemeToggle from "@/components/ui/DitherThemeToggle";

export default function Example() {
  const [dark, setDark] = useState(false);

  return (
    <DitherThemeToggle
      value={dark}
      cell={8}
      onChange={(next) => {
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
      }}
    />
  );
}`,
  'liquid-boost': `import LiquidBoost from "@/components/ui/LiquidBoost";

export default function Example() {
  return <LiquidBoost defaultValue={10} onValueChange={(v) => console.log(v)} />;
}`,
  'dither-toggle': `"use client";

import { useState } from "react";
import DitherToggle from "@/components/ui/DitherToggle";

export default function Example() {
  const [day, setDay] = useState(true);

  return (
    <DitherToggle
      checked={day}
      width={200}
      onCheckedChange={(next) => {
        setDay(next);
        document.documentElement.classList.toggle("dark", !next);
      }}
    />
  );
}`,
  'long-press-react': `import LongPressReact from "@/components/ui/LongPressReact";

export default function Example() {
  return (
    <LongPressReact holdMs={380} onReact={(emoji) => console.log("reacted:", emoji)}>
      Are we still on for coffee?
    </LongPressReact>
  );
}

// Pick your own reactions:
// <LongPressReact emojis={["\u2764\ufe0f", "\ud83d\ude02", "\ud83d\udc4d"]}>...</LongPressReact>`,
  'emoji-board': `import EmojiBoard from "@/components/ui/EmojiBoard";

export default function Example() {
  return (
    <EmojiBoard
      holdMs={380}
      storageKey="emoji-board.recent"
      onSelect={(emoji) => console.log("picked:", emoji)}
      onClose={() => console.log("closed")}
    />
  );
}`,

  // ── Charts (all five are named exports of one GraphKit.tsx) ──────────────
  'dot-plan-chart': `import { DotPlanChart } from "@/components/ui/GraphKit";

export default function Example() {
  return (
    <div className="w-[520px]">
      <DotPlanChart title="Treats this month" theme="light" onInspect={(point) => console.log(point)} />
    </div>
  );
}

// Pass your own series:
// <DotPlanChart data={[{ label: "Mon", value: 12, compare: 10 }, { label: "Tue", value: 19, compare: 20 }]} />`,
  'area-chart': `import { AreaChart } from "@/components/ui/GraphKit";

export default function Example() {
  return (
    <div className="w-[520px]">
      <AreaChart title="Naps taken" theme="light" onInspect={(point) => console.log(point)} />
    </div>
  );
}`,
  'growth-chart': `import { GrowthChart } from "@/components/ui/GraphKit";

export default function Example() {
  return (
    <div className="w-[520px]">
      <GrowthChart title="Cat habits" theme="dark" onInspect={(point) => console.log(point)} />
    </div>
  );
}`,
  'glow-cash-chart': `import { GlowCashChart } from "@/components/ui/GraphKit";

export default function Example() {
  return (
    <div className="w-[520px]">
      <GlowCashChart title="Treat jar" theme="dark" onInspect={(point) => console.log(point)} />
    </div>
  );
}`,
  'traffic-globe': `import { TrafficGlobe } from "@/components/ui/GraphKit";

export default function Example() {
  return (
    <div className="w-[520px]">
      <TrafficGlobe title="Cats online" theme="dark" onChange={(city) => console.log(city)} />
    </div>
  );
}`,

  // ── Loaders ──────────────────────────────────────────────────────────────
  'dither-reveal': `import { GridReveal } from "@/components/ui/DitherReveal";

export default function Example() {
  return (
    <GridReveal
      src="/render.png"
      alt="Generated render"
      caption="Generating image"
      estimatedDuration={6000}
      onRevealComplete={() => console.log("revealed")}
    />
  );
}

// Drive it from your own job progress instead of the estimate:
// <GridReveal src={url} progress={0.42} />`,
  'glass-loader': `import { GlassLoader } from "@/components/ui/GlassLoader";

export default function Example() {
  return <GlassLoader variant="cloud" size={48} speed={1} label="Loading" />;
}`,
  'dither-loader': `import { DitherLoader } from "@/components/ui/DitherLoader";

export default function Example() {
  return <DitherLoader variant="chip" size={48} speed={1} label="Loading" />;
}`,

  // ── Cursors ──────────────────────────────────────────────────────────────
  // ── Navbars ──────────────────────────────────────────────────────────────
  'pill-expand-navbar': `import PillExpandNavbarShowcase from "@/components/ui/PillExpandNavbarShowcase";

export default function Example() {
  return <PillExpandNavbarShowcase />;
}`,
  'dark-mode-mobile-navbar': `import DarkModeMobileNavbarShowcase from "@/components/ui/DarkModeMobileNavbarShowcase";

export default function Example() {
  return <DarkModeMobileNavbarShowcase />;
}`,
  'glass-action-dock': `import GlassActionDockShowcase from "@/components/ui/GlassActionDockShowcase";

export default function Example() {
  return <GlassActionDockShowcase />;
}`,
  'skeleton-nav-reveal': `import SkeletonNavRevealShowcase from "@/components/ui/SkeletonNavRevealShowcase";

export default function Example() {
  return <SkeletonNavRevealShowcase />;
}`,
  'glass-stretch-nav': `import GlassStretchNavShowcase from "@/components/ui/GlassStretchNavShowcase";

export default function Example() {
  return <GlassStretchNavShowcase />;
}`,
  'expanding-nav': `import ExpandingNav from "@/components/ui/ExpandingNav";

export default function Example() {
  return (
    <ExpandingNav
      defaultActive="search"
      onChange={(id) => console.log("active:", id)}
    />
  );
}

// Supply your own items:
// <ExpandingNav items={[{ id: "home", label: "Home", icon: Home }]} />`,
  'share-sheet-toolbar': `import ShareSheetToolbarShowcase from "@/components/ui/ShareSheetToolbarShowcase";

export default function Example() {
  return <ShareSheetToolbarShowcase />;
}`,
  'liquid-glass-nav': `"use client";

import { useState } from "react";
import LiquidGlassNav from "@/components/ui/LiquidGlassNav";

export default function Example() {
  const [active, setActive] = useState("Home");

  return <LiquidGlassNav active={active} onSelect={setActive} showThemeToggle />;
}`,
  'reading-progress-pill': `"use client";

import { useRef } from "react";
import ReadingProgressPill from "@/components/ui/ReadingProgressPill";

export default function Article() {
  const scroller = useRef(null);

  return (
    <div ref={scroller} className="h-screen overflow-y-auto">
      <ReadingProgressPill scrollRef={scroller} headingSelector="h2" fallbackLabel="Introduction" />
      <article>{/* your h2 sections */}</article>
    </div>
  );
}`,

  // ── Search Bars ──────────────────────────────────────────────────────────
  'animated-search-demo': `import AnimatedSearchDemo from "@/components/ui/AnimatedSearchDemo";

export default function Example() {
  return (
    <AnimatedSearchDemo
      placeholder="Search for something..."
      onSearch={(query) => console.log(query)}
    />
  );
}`,
  'command-search': `import CommandSearch from "@/components/ui/CommandSearch";

export default function Example() {
  return (
    <CommandSearch
      placeholder="e.g. navbar, orb, button"
      width={420}
      debounceMs={250}
      fetchProjects={async (query) => searchMyIndex(query)}
      onSelect={(item) => console.log(item)}
    />
  );
}`,

  // ── Cards ────────────────────────────────────────────────────────────────
  'health-stack': `import HealthStackV2 from "@/components/ui/HealthStackV2";

export default function Example() {
  return (
    <HealthStackV2
      initialMetric="heart"
      autoPlay
      interval={5200}
      onChange={(metric) => console.log(metric)}
    />
  );
}

// Feed your own readings:
// <HealthStackV2 history={myHistory} endDate={new Date()} />`,
  'liquid-faq': `import LiquidFAQ from "@/components/ui/LiquidFAQ";

export default function Example() {
  return <LiquidFAQ />;
}`,
  'liquid-todo': `import TodoList from "@/components/ui/LiquidTodo";

export default function Example() {
  return (
    <TodoList
      accent="#007aff"
      settleDelay={650}
      onChange={(items) => console.log(items)}
    />
  );
}`,
  'receipt-printer': `import { ReceiptPrinter } from "@/components/ui/ReceiptPrinter";

export default function Example() {
  return (
    <ReceiptPrinter
      paperWidth={300}
      confetti
      printLabel="Print receipt"
      onPrinted={() => console.log("printed")}
      onTear={() => console.log("torn off")}
    />
  );
}

// The full payment screen around it is the file's default export:
// import PaymentStatusScreen from "@/components/ui/ReceiptPrinter";`,

  // ── UI for AI ────────────────────────────────────────────────────────────
  'marbled-fluid-orb': `import MarbledFluidOrb from "@/components/ui/MarbledFluidOrb";

export default function Example() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-black/10 bg-white px-4 py-2 shadow-lg">
      <MarbledFluidOrb size={40} speed={1} />
      <span className="text-sm text-neutral-600">thinking...</span>
    </div>
  );
}`,
  'particle-morph-orb': `import ParticleMorphOrb from "@/components/ui/ParticleMorphOrb";

export default function Example() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-[#18181B] px-4 py-2 shadow-2xl">
      <ParticleMorphOrb size={56} speed={1} pointCount={1800} />
      <span className="text-sm text-neutral-300">deep thinking...</span>
    </div>
  );
}`,
  'dither-effort': `import { DitherEffort } from "@/components/ui/ThinkingEffort";

export default function Example() {
  return (
    <DitherEffort
      defaultValue={1}
      onChange={(level, name) => console.log(level, name)}
    />
  );
}`,
  'liquid-effort': `import { LiquidEffort } from "@/components/ui/ThinkingEffort";

export default function Example() {
  return (
    <LiquidEffort
      defaultValue={1}
      onChange={(level, name) => console.log(level, name)}
    />
  );
}`,
  'liquid-message': `import LiquidMessage from "@/components/ui/LiquidMessage";

export default function Example() {
  return (
    <LiquidMessage
      onSend={(text) => console.log("send:", text)}
      pickDrive={() => console.log("open file picker")}
    />
  );
}`,
  'glass-status': `import { GlassStatus } from "@/components/ui/GlassStatus";

export default function Example() {
  return <GlassStatus status="todo" size={32} />;
}

// Every available status:
// import { statuses } from "@/components/ui/GlassStatus";`,
  'dither-status': `import { DitherStatus } from "@/components/ui/DitherStatus";

export default function Example() {
  return <DitherStatus state="thinking" theme="dark" iconSize={18} />;
}

// Every available state:
// import { DITHER_STATES } from "@/components/ui/DitherStatus";`,
  'cat-badge': `import { CatBadge } from "@/components/ui/CatBadge";

export default function Example() {
  return <CatBadge status="pending" theme="light" size="md" />;
}

// Override the preset piece by piece:
// <CatBadge tone="purple" mood="sleepy" label="Napping" />`,
  'agent-thinking': `import AgentThinking from "@/components/ui/AgentThinking";

export default function Example() {
  return <AgentThinking variant="wave" label="Checking the sunny rug" />;
}`,
  'composer-loader': `import ComposerLoader from "@/components/ui/ComposerLoader";

export default function Example() {
  return (
    <ComposerLoader active>
      <div className="px-4 py-3 text-sm">Ask anything…</div>
    </ComposerLoader>
  );
}`,
  'agent-stream-log': `import AgentStreamLog from "@/components/ui/AgentStreamLog";

export default function Example() {
  return <AgentStreamLog stepMs={800} />;
}`,
  'segmented-control': `import SegmentedControl from "@/components/ui/SegmentedControl";

export default function Example() {
  return (
    <SegmentedControl
      options={[
        { id: "nap", label: "Nap" },
        { id: "treats", label: "Treats" },
      ]}
    />
  );
}`,
  'otp-pin-input': `import OtpPinInput from "@/components/ui/OtpPinInput";

export default function Example() {
  return <OtpPinInput length={6} onComplete={(code) => console.log(code)} />;
}`,
  'spotlight-cards': `import SpotlightCard from "@/components/ui/SpotlightCards";

export default function Example() {
  return (
    <SpotlightCard>
      <h3 className="font-semibold">Pointer glow</h3>
      <p className="text-sm">Move your cursor across this card.</p>
    </SpotlightCard>
  );
}`,
  'animated-beam': `import AnimatedBeam from "@/components/ui/AnimatedBeam";

export default function Example() {
  return (
    <div className="relative h-[220px] w-[420px]">
      <AnimatedBeam from={{ x: 56, y: 48 }} to={{ x: 210, y: 110 }} curvature={-24} />
    </div>
  );
}`,
  'infinite-marquee': `import InfiniteMarquee from "@/components/ui/InfiniteMarquee";

export default function Example() {
  return (
    <InfiniteMarquee duration={22}>
      <div className="rounded-xl border px-4 py-2">Mochi</div>
      <div className="rounded-xl border px-4 py-2">Biscuit</div>
    </InfiniteMarquee>
  );
}`,
  'scramble-text': `import ScrambleText from "@/components/ui/ScrambleText";

export default function Example() {
  return <ScrambleText text="Flawik UI Library" className="text-2xl font-semibold" />;
}`,
  'rolling-counter': `import RollingCounter from "@/components/ui/RollingCounter";

export default function Example() {
  return <RollingCounter value={142} className="text-5xl" />;
}`,
  'shimmer-button': `import ShimmerButton from "@/components/ui/ShimmerButton";

export default function Example() {
  return <ShimmerButton tone="blue">Get component</ShimmerButton>;
}`,
  'flip-countdown': `import FlipCountdown from "@/components/ui/FlipCountdown";

export default function Example() {
  return <FlipCountdown initialSeconds={3725} running />;
}`,
  'tilt-card': `import TiltCard from "@/components/ui/TiltCard";

export default function Example() {
  return (
    <TiltCard>
      <h3 className="text-lg font-semibold">Mochi Studio Pass</h3>
      <p className="text-sm">Move your cursor to tilt.</p>
    </TiltCard>
  );
}`,
  'noise-effect': `import NoiseEffect from "@/components/ui/NoiseEffect";

export default function Example() {
  return (
    <div className="relative h-56 overflow-hidden rounded-2xl">
      <NoiseEffect opacity={0.14} speed={80} />
    </div>
  );
}`,
  'dot-grid-blocks': `import DotGridBlocks from "@/components/ui/DotGridBlocks";

export default function Example() {
  return <DotGridBlocks />;
}`,
  'magnetic-button': `import MagneticButton from "@/components/ui/MagneticButton";

export default function Example() {
  return <MagneticButton>Pull me gently</MagneticButton>;
}`,
  'border-beam-button': `import BorderBeamButton from "@/components/ui/BorderBeamButton";

export default function Example() {
  return <BorderBeamButton>Inspect component</BorderBeamButton>;
}`,
  'cursor-trail': `import CursorTrail from "@/components/ui/CursorTrail";

export default function Example() {
  return <CursorTrail />;
}`,
  'clip-path-reveal': `import ClipPathReveal from "@/components/ui/ClipPathReveal";

export default function Example() {
  return (
    <ClipPathReveal preset="iris">
      <div className="p-8">Geometric reveal</div>
    </ClipPathReveal>
  );
}`,
  'timeline-reveal': `import TimelineReveal from "@/components/ui/TimelineReveal";

export default function Example() {
  return <TimelineReveal activeIndex={1} />;
}`,
  'blur-vignette': `import BlurVignette from "@/components/ui/BlurVignette";

export default function Example() {
  return (
    <BlurVignette blur={12} height="48%" className="h-64 w-80">
      <img src="/images/cats/moon-cat.jpg" alt="Moon cat" className="h-full w-full object-cover" />
    </BlurVignette>
  );
}`,
  'webgl2-glass-lens': `import Webgl2GlassLens from "@/components/ui/Webgl2GlassLens";

export default function Example() {
  return (
    <div className="h-[380px] w-full max-w-[680px]">
      <Webgl2GlassLens theme="dark" radius={86} refraction={0.62} frost={0.14} />
    </div>
  );
}`,
  'liquid-glass-card': `import LiquidGlassCard from "@/components/ui/LiquidGlassCard";

export default function Example() {
  return (
    <LiquidGlassCard displacement={28} blur={8} className="w-72">
      <h3 className="font-semibold">Refraction card</h3>
      <p className="text-sm opacity-80">Drag across the surface behind it.</p>
    </LiquidGlassCard>
  );
}`,
  'liquid-slide-confirm': `import LiquidSlideConfirm from "@/components/ui/LiquidSlideConfirm";

export default function Example() {
  return (
    <LiquidSlideConfirm
      label="Slide to feed the cat"
      confirmedLabel="Bowl refilled"
      onConfirm={() => console.log("confirmed")}
    />
  );
}`,
  'shader-mesh-gradient': `import ShaderMeshGradient from "@/components/ui/ShaderMeshGradient";

export default function Example() {
  return (
    <div className="h-[380px] w-full max-w-[680px]">
      <ShaderMeshGradient theme="dark" speed={0.8} strength={0.75} density={1.6} />
    </div>
  );
}`,
  'morphing-dialog': `import MorphingDialog from "@/components/ui/MorphingDialog";

export default function Example() {
  return (
    <MorphingDialog
      eyebrow="Library note"
      title="Whisker Motion Guide"
      subtitle="Spring curves tuned for calm UI"
      summary="Shared layout transitions keep elements anchored as they expand."
      details={[{ label: "Stiffness", value: "360" }, { label: "Damping", value: "32" }]}
    />
  );
}`,
  'image-comparison': `import ImageComparison from "@/components/ui/ImageComparison";

export default function Example() {
  return (
    <div className="h-[340px] w-full max-w-[600px]">
      <ImageComparison left={<div className="h-full bg-white" />} right={<div className="h-full bg-black" />} />
    </div>
  );
}`,
  'magnetic-dock': `import { Cat, Home, Search } from "lucide-react";
import MagneticDock from "@/components/ui/MagneticDock";

export default function Example() {
  return (
    <MagneticDock
      activeId="cats"
      items={[
        { id: "home", label: "Home", icon: Home },
        { id: "cats", label: "Cats", icon: Cat },
        { id: "search", label: "Search", icon: Search },
      ]}
      onSelect={(id) => console.log(id)}
    />
  );
}`,
  'animated-icon-pack': `import AnimatedIconPack from "@/components/ui/AnimatedIconPack";

export default function Example() {
  return <AnimatedIconPack />;
}`,
  'glass-button': `import GlassButton from "@/components/ui/GlassButton";
export default () => <GlassButton variant="accent">Pet cat</GlassButton>;`,
  'glass-button-group': `import GlassButtonGroup from "@/components/ui/GlassButtonGroup";
export default () => <GlassButtonGroup items={[{ id: "save", label: "Save" }]} activeId="save" onSelect={() => {}} />;`,
  'glass-action-button': `import GlassActionButton from "@/components/ui/GlassActionButton";
export default () => <GlassActionButton label="Publish cat notes" />;`,
  'glass-switch': `import GlassSwitch from "@/components/ui/GlassSwitch";
export default () => <GlassSwitch checked={true} onChange={() => {}} label="Purr engine" />;`,
  'glass-checkbox': `import GlassCheckbox from "@/components/ui/GlassCheckbox";
export default () => <GlassCheckbox checked={true} onChange={() => {}} label="Refill water" />;`,
  'glass-slider': `import GlassSlider from "@/components/ui/GlassSlider";
export default () => <GlassSlider label="Warmth" value={68} onChange={() => {}} />;`,
  'glass-input': `import GlassInput from "@/components/ui/GlassInput";
export default () => <GlassInput label="Cat name" value="Miso" onChange={() => {}} />;`,
  'glass-search': `import GlassSearch from "@/components/ui/GlassSearch";
export default () => <GlassSearch items={["Miso", "Nori", "Mochi"]} />;`,
  'glass-select': `import GlassSelect from "@/components/ui/GlassSelect";
export default () => <GlassSelect options={[{ value: "rug", label: "Sunny rug" }]} value="rug" onChange={() => {}} />;`,
  'glass-segmented': `import GlassSegmented from "@/components/ui/GlassSegmented";
export default () => <GlassSegmented options={[{ value: "day", label: "Day" }, { value: "night", label: "Night" }]} value="day" onChange={() => {}} />;`,
  'glass-rating': `import GlassRating from "@/components/ui/GlassRating";
export default () => <GlassRating value={4} onChange={() => {}} />;`,
  'glass-tabs': `import GlassTabs from "@/components/ui/GlassTabs";
export default () => <GlassTabs tabs={[{ id: "a", label: "A", content: "Content" }]} activeId="a" onChange={() => {}} />;`,
  'glass-tab-bar': `import { Cat } from "lucide-react";
import GlassTabBar from "@/components/ui/GlassTabBar";
export default () => <GlassTabBar items={[{ id: "feed", label: "Feed", icon: Cat }]} activeId="feed" onChange={() => {}} />;`,
  'glass-accordion': `import GlassAccordion from "@/components/ui/GlassAccordion";
export default () => <GlassAccordion items={[{ title: "Nap time", body: "Afternoon sunbeam." }]} />;`,
  'glass-breadcrumbs': `import GlassBreadcrumbs from "@/components/ui/GlassBreadcrumbs";
export default () => <GlassBreadcrumbs items={["Library", "Cats", "Miso"]} />;`,
  'glass-pagination': `import GlassPagination from "@/components/ui/GlassPagination";
export default () => <GlassPagination page={2} total={5} onChange={() => {}} />;`,
  'glass-dialog': `import GlassDialog from "@/components/ui/GlassDialog";
export default () => <GlassDialog open={false} onClose={() => {}} title="Reserve spot" />;`,
  'glass-toast': `import GlassToast from "@/components/ui/GlassToast";
export default () => <GlassToast toasts={[{ id: 1, title: "Bowl refilled" }]} onDismiss={() => {}} />;`,
  'glass-tooltip': `import GlassTooltip from "@/components/ui/GlassTooltip";
export default () => <GlassTooltip label="Sunny chair"><button>Hover</button></GlassTooltip>;`,
  'glass-counter': `import GlassCounter from "@/components/ui/GlassCounter";
export default () => <GlassCounter value={42} label="Naps logged" />;`,
  'glass-carousel': `import GlassCarousel from "@/components/ui/GlassCarousel";
export default () => <GlassCarousel slides={[{ tag: "01", title: "Miso", subtitle: "Tabby" }]} />;`,
  'glass-badge': `import GlassBadge from "@/components/ui/GlassBadge";
export default () => <GlassBadge label="Tabby" active />;`,
  'glass-gauge': `import GlassGauge from "@/components/ui/GlassGauge";
export default () => <GlassGauge value={74} label="Nap charge" />;`,
  'glass-date-reel': `import GlassDateReel from "@/components/ui/GlassDateReel";
export default () => <GlassDateReel month="Dec" day={30} year={2026} onChange={() => {}} />;`,
  'glass-popover': `import GlassPopover from "@/components/ui/GlassPopover";
export default () => <GlassPopover triggerLabel="Actions" items={[{ id: "save", label: "Save" }]} onSelect={() => {}} />;`,
  'glass-alert': `import GlassAlert from "@/components/ui/GlassAlert";
export default () => <GlassAlert title="Treats stocked" description="Jar refilled." />;`,
  'glass-avatar': `import GlassAvatar from "@/components/ui/GlassAvatar";
export default () => <GlassAvatar initials="MI" name="Miso" status="Napping" />;`,
  'glass-drawer': `import GlassDrawer from "@/components/ui/GlassDrawer";
export default () => <GlassDrawer open={false} onClose={() => {}} title="Details" />;`,
  'glass-list': `import GlassList from "@/components/ui/GlassList";
export default () => <GlassList items={[{ id: "1", title: "Miso", meta: "Asleep" }]} />;`,
  'glass-progress': `import GlassProgress from "@/components/ui/GlassProgress";
export default () => <GlassProgress value={64} label="Sync" />;`,
  'glass-radio': `import GlassRadio from "@/components/ui/GlassRadio";
export default () => <GlassRadio options={[{ value: "a", label: "Salmon" }]} value="a" onChange={() => {}} />;`,
  'glass-skeleton': `import GlassSkeleton from "@/components/ui/GlassSkeleton";
export default () => <GlassSkeleton />;`,
  'glass-table': `import GlassTable from "@/components/ui/GlassTable";
export default () => <GlassTable columns={[{ key: "c", label: "Cat" }]} rows={[{ id: 1, c: "Miso" }]} />;`,
  'glass-divider': `import GlassDivider from "@/components/ui/GlassDivider";
export default () => <GlassDivider label="Afternoon" />;`,
  'glass-textarea': `import GlassTextarea from "@/components/ui/GlassTextarea";
export default () => <GlassTextarea label="Notes" value="Quiet day." onChange={() => {}} />;`,
  'fluted-glass': `import FlutedGlass from "@/components/ui/FlutedGlass";
export default () => <FlutedGlass />;`,
  'text-loop': `import TextLoop from "@/components/ui/TextLoop";
export default () => <TextLoop items={["napping", "purring"]} />;`,
  'text-morph': `import TextMorph from "@/components/ui/TextMorph";
export default () => <TextMorph>Confirmed</TextMorph>;`,
  'text-roll': `import TextRoll from "@/components/ui/TextRoll";
export default () => <TextRoll text="Quiet craft" />;`,
  'text-shimmer': `import TextShimmer from "@/components/ui/TextShimmer";
export default () => <TextShimmer>Loading…</TextShimmer>;`,
  'spinning-text': `import SpinningText from "@/components/ui/SpinningText";
export default () => <SpinningText text="FLAWIK LIBRARY — " />;`,
  'border-trail': `import BorderTrail from "@/components/ui/BorderTrail";
export default () => <BorderTrail>Card content</BorderTrail>;`,
  'glow-effect': `import GlowEffect from "@/components/ui/GlowEffect";
export default () => <GlowEffect>Card content</GlowEffect>;`,
  'animated-group': `import AnimatedGroup from "@/components/ui/AnimatedGroup";
export default () => <AnimatedGroup preset="slide"><div>A</div><div>B</div></AnimatedGroup>;`,
  'transition-panel': `import TransitionPanel from "@/components/ui/TransitionPanel";
export default () => <TransitionPanel activeIndex={0} panels={[<div>One</div>, <div>Two</div>]} />;`,
  'dynamic-toolbar': `import DynamicToolbar from "@/components/ui/DynamicToolbar";
export default () => <DynamicToolbar />;`,
  'orbiting-circles': `import OrbitingCircles from "@/components/ui/OrbitingCircles";
export default () => <OrbitingCircles center={<span>●</span>} inner={[<span>A</span>]} />;`,
  'meteors': `import Meteors from "@/components/ui/Meteors";
export default () => <div className="relative h-48 overflow-hidden"><Meteors count={12} /></div>;`,
  'flickering-grid': `import FlickeringGrid from "@/components/ui/FlickeringGrid";
export default () => <div className="h-48"><FlickeringGrid /></div>;`,
  'retro-grid': `import RetroGrid from "@/components/ui/RetroGrid";
export default () => <div className="relative h-48 overflow-hidden"><RetroGrid /></div>;`,
  'ripple-field': `import RippleField from "@/components/ui/RippleField";
export default () => <div className="relative h-48 overflow-hidden"><RippleField /></div>;`,
  'typing-animation': `import TypingAnimation from "@/components/ui/TypingAnimation";
export default () => <TypingAnimation text="Hello world." />;`,
  'word-rotate': `import WordRotate from "@/components/ui/WordRotate";
export default () => <WordRotate words={["Nap", "Play", "Sleep"]} />;`,
  'avatar-circles': `import AvatarCircles from "@/components/ui/AvatarCircles";
export default () => <AvatarCircles items={[{ name: "Miso", initials: "MI" }]} extraCount={4} />;`,
  'bento-grid': `import BentoGrid from "@/components/ui/BentoGrid";
export default () => <BentoGrid items={[{ title: "Notes", body: "Quiet.", wide: true }]} />;`,
  'file-tree': `import FileTree from "@/components/ui/FileTree";
export default () => <FileTree nodes={[{ name: "cats", children: [{ name: "Miso.md" }] }]} />;`,
  'dynamic-island': `import DynamicIsland from "@/components/ui/DynamicIsland";
export default () => <DynamicIsland />;`,
  'choice-poll': `import ChoicePoll from "@/components/ui/ChoicePoll";
export default () => <ChoicePoll options={[{ label: "Box", votes: 12 }, { label: "Rug", votes: 8 }]} />;`,
  'sortable-list': `import SortableList from "@/components/ui/SortableList";
export default () => <SortableList initialItems={[{ id: "1", label: "Feed cat" }]} />;`,
  'lightboard': `import Lightboard from "@/components/ui/Lightboard";
export default () => <Lightboard />;`,
  'prompt-composer': `import PromptComposer from "@/components/ui/PromptComposer";
export default () => <PromptComposer />;`,
  'pulsating-button': `import PulsatingButton from "@/components/ui/PulsatingButton";
export default () => <PulsatingButton>Start</PulsatingButton>;`,
  'animated-list': `import AnimatedList from "@/components/ui/AnimatedList";
export default () => <AnimatedList items={[{ id: 1, title: "Alert", meta: "Now", time: "14:00" }]} />;`,
  'hold-button': `import HoldButton from "@/components/ui/HoldButton";
export default () => <HoldButton />;`,
  'undo-button': `import UndoButton from "@/components/ui/UndoButton";
export default () => <UndoButton />;`,
  'save-button': `import SaveButton from "@/components/ui/SaveButton";
export default () => <SaveButton />;`,
  'signature-pad': `import SignaturePad from "@/components/ui/SignaturePad";
export default () => <SignaturePad />;`,
  'detent-dial': `import DetentDial from "@/components/ui/DetentDial";
export default () => <DetentDial />;`,
  'spoiler-text': `import SpoilerText from "@/components/ui/SpoilerText";
export default () => <SpoilerText>Hidden text.</SpoilerText>;`,
  'card-stack': `import CardStack from "@/components/ui/CardStack";
export default () => <CardStack initialCards={[{ id: 1, tag: "01", title: "Miso", body: "Tabby" }]} />;`,
  'card-flip': `import CardFlip from "@/components/ui/CardFlip";
export default () => <CardFlip front={<span>Front</span>} back={<span>Back</span>} />;`,
  'kanban-board': `import KanbanBoard from "@/components/ui/KanbanBoard";
export default () => <KanbanBoard initialTasks={[{ id: 1, title: "Feed cat", col: 0 }]} />;`,
  'contribution-graph': `import ContributionGraph from "@/components/ui/ContributionGraph";
export default () => <ContributionGraph weeks={12} />;`,
  'mini-calendar': `import MiniCalendar from "@/components/ui/MiniCalendar";
export default () => <MiniCalendar />;`,
  'qr-code-card': `import QrCodeCard from "@/components/ui/QrCodeCard";
export default () => <QrCodeCard seed="flawik" label="flawik.ui" />;`,
  'dropzone': `import Dropzone from "@/components/ui/Dropzone";
export default () => <Dropzone />;`,
  'choicebox': `import Choicebox from "@/components/ui/Choicebox";
export default () => <Choicebox options={[{ id: "a", title: "Morning", desc: "Windowsill" }]} />;`,
  'tag-picker': `import TagPicker from "@/components/ui/TagPicker";
export default () => <TagPicker available={["Tabby", "Calm"]} />;`,
  'shooting-stars': `import ShootingStars from "@/components/ui/ShootingStars";
export default () => <div className="relative h-48 overflow-hidden"><ShootingStars /></div>;`,
  'ai-tool-approval': `import AiToolApproval from "@/components/ui/AiToolApproval";
export default () => <AiToolApproval />;`,
  'agent-ring': `import AgentRing from "@/components/ui/AgentRing";
export default () => <AgentRing />;`,
  'voice-bloom': `import VoiceBloom from "@/components/ui/VoiceBloom";
export default () => <VoiceBloom />;`,
  'ai-citations': `import AiCitations from "@/components/ui/AiCitations";
export default () => <AiCitations answer="Calm rest." sources={[{ id: 1, title: "Guide", note: "Note." }]} />;`,
  'docs-callout': `import DocsCallout from "@/components/ui/DocsCallout";
export default () => <DocsCallout>Tip text.</DocsCallout>;`,
  'docs-steps': `import DocsSteps from "@/components/ui/DocsSteps";
export default () => <DocsSteps steps={[{ title: "Step 1", body: "Start." }]} />;`,
  'docs-type-table': `import DocsTypeTable from "@/components/ui/DocsTypeTable";
export default () => <DocsTypeTable rows={[{ name: "size", type: "string", defaultVal: "'md'" }]} />;`,
  'pricing-toggle': `import PricingToggle from "@/components/ui/PricingToggle";
export default () => <PricingToggle />;`,
  'motion-accordion': `import MotionAccordion from "@/components/ui/MotionAccordion";
export default () => <MotionAccordion items={[{ id: "a", title: "Question", body: "Answer." }]} />;`,
  'animated-background': `import AnimatedBackground from "@/components/ui/AnimatedBackground";
export default () => <AnimatedBackground items={[{ id: "a", label: "Overview" }, { id: "b", label: "Naps" }]} />;`,
  'animated-number': `import AnimatedNumber from "@/components/ui/AnimatedNumber";
export default () => <AnimatedNumber value={1248} />;`,
  'motion-carousel': `import MotionCarousel from "@/components/ui/MotionCarousel";
export default () => <MotionCarousel slides={[{ id: "1", kicker: "01", title: "Slide", body: "Details." }]} />;`,
  'custom-cursor': `import CustomCursor from "@/components/ui/CustomCursor";
export default () => <CustomCursor label="Miso"><div className="p-10">Hover here</div></CustomCursor>;`,
  'motion-dialog': `import MotionDialog from "@/components/ui/MotionDialog";
export default () => <MotionDialog triggerLabel="Open" title="Report" description="Summary." />;`,
  'motion-disclosure': `import MotionDisclosure from "@/components/ui/MotionDisclosure";
export default () => <MotionDisclosure label="Details">Checklist copy.</MotionDisclosure>;`,
  'in-view-reveal': `import InViewReveal from "@/components/ui/InViewReveal";
export default () => <InViewReveal><div>Revealed card</div></InViewReveal>;`,
  'infinite-slider': `import InfiniteSlider from "@/components/ui/InfiniteSlider";
export default () => <InfiniteSlider items={["Miso", "Nori", "Biscuit"]} />;`,
  'magnetic-wrap': `import MagneticWrap from "@/components/ui/MagneticWrap";
export default () => <MagneticWrap><button>Hover me</button></MagneticWrap>;`,
  'morphing-popover': `import MorphingPopover from "@/components/ui/MorphingPopover";
export default () => <MorphingPopover triggerLabel="Add note" />;`,
  'progressive-blur': `import ProgressiveBlur from "@/components/ui/ProgressiveBlur";
export default () => <div className="relative h-24"><ProgressiveBlur className="h-full w-full" /></div>;`,
  'scroll-progress-bar': `import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
export default () => <ScrollProgressBar containerRef={ref} />;`,
  'sliding-number': `import SlidingNumber from "@/components/ui/SlidingNumber";
export default () => <SlidingNumber value={42} />;`,
  'spotlight-lens': `import SpotlightLens from "@/components/ui/SpotlightLens";
export default () => <SpotlightLens className="p-6">Move pointer</SpotlightLens>;`,
  'text-effect': `import TextEffect from "@/components/ui/TextEffect";
export default () => <TextEffect text="Quiet paws across the floor" />;`,
  'text-scramble': `import TextScramble from "@/components/ui/TextScramble";
export default () => <TextScramble text="FLAWIK SYSTEM" />;`,
  'text-shimmer-wave': `import TextShimmerWave from "@/components/ui/TextShimmerWave";
export default () => <TextShimmerWave>Indexing...</TextShimmerWave>;`,
  'tilt-panel': `import TiltPanel from "@/components/ui/TiltPanel";
export default () => <TiltPanel className="p-6 rounded-2xl border">Tilt card</TiltPanel>;`,
  'expandable-toolbar': `import ExpandableToolbar from "@/components/ui/ExpandableToolbar";
export default () => <ExpandableToolbar />;`,
  'dot-pattern': `import DotPattern from "@/components/ui/DotPattern";
export default () => <div className="relative h-40"><DotPattern className="absolute inset-0" /></div>;`,
  'grid-pattern': `import GridPattern from "@/components/ui/GridPattern";
export default () => <div className="relative h-40"><GridPattern className="absolute inset-0" /></div>;`,
  'animated-grid-pattern': `import AnimatedGridPattern from "@/components/ui/AnimatedGridPattern";
export default () => <div className="relative h-40"><AnimatedGridPattern className="absolute inset-0" /></div>;`,
  'hexagon-pattern': `import HexagonPattern from "@/components/ui/HexagonPattern";
export default () => <div className="relative h-40"><HexagonPattern className="absolute inset-0" /></div>;`,
  'striped-pattern': `import StripedPattern from "@/components/ui/StripedPattern";
export default () => <div className="relative h-40"><StripedPattern className="absolute inset-0" /></div>;`,
  'interactive-grid-pattern': `import InteractiveGridPattern from "@/components/ui/InteractiveGridPattern";
export default () => <div className="h-40"><InteractiveGridPattern /></div>;`,
  'light-rays': `import LightRays from "@/components/ui/LightRays";
export default () => <div className="relative h-40 overflow-hidden"><LightRays /></div>;`,
  'warp-background': `import WarpBackground from "@/components/ui/WarpBackground";
export default () => <WarpBackground className="p-10">Content</WarpBackground>;`,
  'noise-texture': `import NoiseTexture from "@/components/ui/NoiseTexture";
export default () => <div className="relative h-40"><NoiseTexture className="absolute inset-0" /></div>;`,
  'hyper-text': `import HyperText from "@/components/ui/HyperText";
export default () => <HyperText text="FLAWIK LAB" />;`,
  'sparkles-text': `import SparklesText from "@/components/ui/SparklesText";
export default () => <SparklesText>Flawik UI</SparklesText>;`,
  'line-shadow-text': `import LineShadowText from "@/components/ui/LineShadowText";
export default () => <LineShadowText className="text-5xl">Miso</LineShadowText>;`,
  'highlighter-text': `import HighlighterText from "@/components/ui/HighlighterText";
export default () => <p>A <HighlighterText>warm sill</HighlighterText></p>;`,
  'animated-shiny-text': `import AnimatedShinyText from "@/components/ui/AnimatedShinyText";
export default () => <AnimatedShinyText>New release</AnimatedShinyText>;`,
  'morphing-text': `import MorphingText from "@/components/ui/MorphingText";
export default () => <MorphingText words={["Calm", "Crisp", "Tactile"]} />;`,
  'text-3d-flip': `import Text3dFlip from "@/components/ui/Text3dFlip";
export default () => <Text3dFlip front="Sleep" back="Sprint" />;`,
  'dia-text-reveal': `import DiaTextReveal from "@/components/ui/DiaTextReveal";
export default () => <DiaTextReveal text="Quiet speed" />;`,
  'scroll-velocity': `import ScrollVelocity from "@/components/ui/ScrollVelocity";
export default () => <ScrollVelocity rowA="FLAWIK UI" rowB="MONOCHROME" />;`,
  'android-mockup': `import AndroidMockup from "@/components/ui/AndroidMockup";
export default () => <AndroidMockup><div className="p-4">App</div></AndroidMockup>;`,
  'iphone-mockup': `import IphoneMockup from "@/components/ui/IphoneMockup";
export default () => <IphoneMockup><div className="p-4">App</div></IphoneMockup>;`,
  'safari-mockup': `import SafariMockup from "@/components/ui/SafariMockup";
export default () => <SafariMockup url="flawik.ui">Page</SafariMockup>;`,
  'terminal-window': `import TerminalWindow from "@/components/ui/TerminalWindow";
export default () => <TerminalWindow lines={[{ text: "$ npm run build" }]} />;`,
  'code-comparison': `import CodeComparison from "@/components/ui/CodeComparison";
export default () => <CodeComparison beforeCode="a" afterCode="b" />;`,
  'animated-circular-progress': `import AnimatedCircularProgress from "@/components/ui/AnimatedCircularProgress";
export default () => <AnimatedCircularProgress value={72} />;`,
  'glare-hover': `import GlareHover from "@/components/ui/GlareHover";
export default () => <GlareHover className="p-6">Hover me</GlareHover>;`,
  'ripple-button': `import RippleButton from "@/components/ui/RippleButton";
export default () => <RippleButton>Click</RippleButton>;`,
  'shiny-button': `import ShinyButton from "@/components/ui/ShinyButton";
export default () => <ShinyButton>Action</ShinyButton>;`,
  'lens-zoom': `import LensZoom from "@/components/ui/LensZoom";
export default () => <LensZoom><div className="p-6">Inspect</div></LensZoom>;`,
  'expandable-card': `import ExpandableCard from "@/components/ui/ExpandableCard";
export default () => <ExpandableCard title="Miso" subtitle="Tabby" details="Details." />;`,
  'feature-carousel': `import FeatureCarousel from "@/components/ui/FeatureCarousel";
export default () => <FeatureCarousel steps={[{ id: "1", label: "01", title: "Step", body: "Copy." }]} />;`,
  'feature-voting': `import FeatureVoting from "@/components/ui/FeatureVoting";
export default () => <FeatureVoting initialItems={[{ id: "1", title: "Perch", desc: "Warm", votes: 12, voted: false }]} />;`,
  'family-drawer': `import FamilyDrawer from "@/components/ui/FamilyDrawer";
export default () => <FamilyDrawer />;`,
  'floating-panel': `import FloatingPanel from "@/components/ui/FloatingPanel";
export default () => <FloatingPanel />;`,
  'shift-card': `import ShiftCard from "@/components/ui/ShiftCard";
export default () => <ShiftCard />;`,
  'metal-button': `import MetalButton from "@/components/ui/MetalButton";
export default () => <MetalButton>Press</MetalButton>;`,
  'pull-cord': `import PullCord from "@/components/ui/PullCord";
export default () => <PullCord />;`,
  'now-playing': `import NowPlaying from "@/components/ui/NowPlaying";
export default () => <NowPlaying />;`,
  'split-flap-text': `import SplitFlapText from "@/components/ui/SplitFlapText";
export default () => <SplitFlapText text="FLAWIK" />;`,
  'wheel-picker': `import WheelPicker from "@/components/ui/WheelPicker";
export default () => <WheelPicker />;`,
  'notification-stack': `import NotificationStack from "@/components/ui/NotificationStack";
export default () => <NotificationStack />;`,
  'amount-pad': `import AmountPad from "@/components/ui/AmountPad";
export default () => <AmountPad />;`,
  'status-island': `import StatusIsland from "@/components/ui/StatusIsland";
export default () => <StatusIsland />;`,
  'avatar-stack': `import AvatarStack from "@/components/ui/AvatarStack";
export default () => <AvatarStack />;`,
  'top-banner': `import TopBanner from "@/components/ui/TopBanner";
export default () => <TopBanner />;`,
  'color-swatch-picker': `import ColorSwatchPicker from "@/components/ui/ColorSwatchPicker";
export default () => <ColorSwatchPicker />;`,
  'filter-combobox': `import FilterCombobox from "@/components/ui/FilterCombobox";
export default () => <FilterCombobox />;`,
  'member-card': `import MemberCard from "@/components/ui/MemberCard";
export default () => <MemberCard />;`,
  'gantt-strip': `import GanttStrip from "@/components/ui/GanttStrip";
export default () => <GanttStrip />;`,
  'copy-snippet': `import CopySnippet from "@/components/ui/CopySnippet";
export default () => <CopySnippet command="npm run registry" />;`,
  'wave-reveal': `import WaveReveal from "@/components/ui/WaveReveal";
export default () => <WaveReveal text="Quiet Paws" />;`,
  'counter-stat-card': `import CounterStatCard from "@/components/ui/CounterStatCard";
export default () => <CounterStatCard />;`,
  'ai-context-meter': `import AiContextMeter from "@/components/ui/AiContextMeter";
export default () => <AiContextMeter />;`,
  'ai-reasoning-drawer': `import AiReasoningDrawer from "@/components/ui/AiReasoningDrawer";
export default () => <AiReasoningDrawer />;`,
  'pulse-beacon': `import PulseBeacon from "@/components/ui/PulseBeacon";
export default () => <PulseBeacon />;`,
  'step-progress-dots': `import StepProgressDots from "@/components/ui/StepProgressDots";
export default () => <StepProgressDots />;`,
  'kbd-shortcut-bar': `import KbdShortcutBar from "@/components/ui/KbdShortcutBar";
export default () => <KbdShortcutBar />;`,
  'toast-queue': `import ToastQueue from "@/components/ui/ToastQueue";
export default () => <ToastQueue />;`,
  'docs-code-tabs': `import DocsCodeTabs from "@/components/ui/DocsCodeTabs";
export default () => <DocsCodeTabs />;`,
  'docs-api-endpoint': `import DocsApiEndpoint from "@/components/ui/DocsApiEndpoint";
export default () => <DocsApiEndpoint />;`,
  'spotlight-faq': `import SpotlightFaq from "@/components/ui/SpotlightFaq";
export default () => <SpotlightFaq />;`,
  'waitlist-bar': `import WaitlistBar from "@/components/ui/WaitlistBar";
export default () => <WaitlistBar />;`,
  'kibo-announcement': `import KiboAnnouncement from "@/components/ui/KiboAnnouncement";
export default () => <KiboAnnouncement />;`,
  'kibo-comparison': `import KiboComparison from "@/components/ui/KiboComparison";
export default () => <KiboComparison />;`,
  'kibo-cursor': `import KiboCursor from "@/components/ui/KiboCursor";
export default () => <KiboCursor />;`,
  'kibo-deck': `import KiboDeck from "@/components/ui/KiboDeck";
export default () => <KiboDeck />;`,
  'kibo-dialog-stack': `import KiboDialogStack from "@/components/ui/KiboDialogStack";
export default () => <KiboDialogStack />;`,
  'kibo-glimpse': `import KiboGlimpse from "@/components/ui/KiboGlimpse";
export default () => <KiboGlimpse />;`,
  'kibo-pill': `import KiboPill from "@/components/ui/KiboPill";
export default () => <KiboPill />;`,
  'kibo-rating': `import KiboRating from "@/components/ui/KiboRating";
export default () => <KiboRating />;`,
  'kibo-relative-time': `import KiboRelativeTime from "@/components/ui/KiboRelativeTime";
export default () => <KiboRelativeTime />;`,
  'kibo-sandbox': `import KiboSandbox from "@/components/ui/KiboSandbox";
export default () => <KiboSandbox />;`,
  'kibo-spinner': `import KiboSpinner from "@/components/ui/KiboSpinner";
export default () => <KiboSpinner />;`,
  'kibo-status': `import KiboStatus from "@/components/ui/KiboStatus";
export default () => <KiboStatus />;`,
  'kibo-stories': `import KiboStories from "@/components/ui/KiboStories";
export default () => <KiboStories />;`,
  'kibo-theme-switcher': `import KiboThemeSwitcher from "@/components/ui/KiboThemeSwitcher";
export default () => <KiboThemeSwitcher />;`,
  'kibo-ticker': `import KiboTicker from "@/components/ui/KiboTicker";
export default () => <KiboTicker />;`,
  'kibo-marquee': `import KiboMarquee from "@/components/ui/KiboMarquee";
export default () => <KiboMarquee />;`,
  'kokonut-action-search': `import KokonutActionSearch from "@/components/ui/KokonutActionSearch";
export default () => <KokonutActionSearch />;`,
  'kokonut-ai-diff-review': `import KokonutAiDiffReview from "@/components/ui/KokonutAiDiffReview";
export default () => <KokonutAiDiffReview />;`,
  'kokonut-ai-plan': `import KokonutAiPlan from "@/components/ui/KokonutAiPlan";
export default () => <KokonutAiPlan />;`,
  'kokonut-ai-tool-calls': `import KokonutAiToolCalls from "@/components/ui/KokonutAiToolCalls";
export default () => <KokonutAiToolCalls />;`,
  'kokonut-ai-suggestions': `import KokonutAiSuggestions from "@/components/ui/KokonutAiSuggestions";
export default () => <KokonutAiSuggestions />;`,
  'kokonut-ai-model-selector': `import KokonutAiModelSelector from "@/components/ui/KokonutAiModelSelector";
export default () => <KokonutAiModelSelector />;`,
  'kokonut-ai-memory': `import KokonutAiMemory from "@/components/ui/KokonutAiMemory";
export default () => <KokonutAiMemory />;`,
  'kokonut-ai-test-results': `import KokonutAiTestResults from "@/components/ui/KokonutAiTestResults";
export default () => <KokonutAiTestResults />;`,
  'kokonut-ai-checkpoint': `import KokonutAiCheckpoint from "@/components/ui/KokonutAiCheckpoint";
export default () => <KokonutAiCheckpoint />;`,
  'kokonut-save-status': `import KokonutSaveStatus from "@/components/ui/KokonutSaveStatus";
export default () => <KokonutSaveStatus />;`,
  'kokonut-tip-selector': `import KokonutTipSelector from "@/components/ui/KokonutTipSelector";
export default () => <KokonutTipSelector />;`,
  'kokonut-profile-menu': `import KokonutProfileMenu from "@/components/ui/KokonutProfileMenu";
export default () => <KokonutProfileMenu />;`,
  'kokonut-glitch-text': `import KokonutGlitchText from "@/components/ui/KokonutGlitchText";
export default () => <KokonutGlitchText />;`,
  'kokonut-slot-picker': `import KokonutSlotPicker from "@/components/ui/KokonutSlotPicker";
export default () => <KokonutSlotPicker />;`,
  'kokonut-focal-point': `import KokonutFocalPoint from "@/components/ui/KokonutFocalPoint";
export default () => <KokonutFocalPoint />;`,
  'kokonut-photo-straighten': `import KokonutPhotoStraighten from "@/components/ui/KokonutPhotoStraighten";
export default () => <KokonutPhotoStraighten />;`,
  'cult-direction-tabs': `import CultDirectionTabs from "@/components/ui/CultDirectionTabs";
export default () => <CultDirectionTabs />;`,
  'cult-cosmic-button': `import CultCosmicButton from "@/components/ui/CultCosmicButton";
export default () => <CultCosmicButton />;`,
  'cult-border-beam-card': `import CultBorderBeamCard from "@/components/ui/CultBorderBeamCard";
export default () => <CultBorderBeamCard />;`,
  'cult-border-beam-input': `import CultBorderBeamInput from "@/components/ui/CultBorderBeamInput";
export default () => <CultBorderBeamInput />;`,
  'cult-cutout-card': `import CultCutoutCard from "@/components/ui/CultCutoutCard";
export default () => <CultCutoutCard />;`,
  'cult-collab-avatar': `import CultCollabAvatar from "@/components/ui/CultCollabAvatar";
export default () => <CultCollabAvatar />;`,
  'cult-feature-poll': `import CultFeaturePoll from "@/components/ui/CultFeaturePoll";
export default () => <CultFeaturePoll />;`,
  'cult-minimal-card': `import CultMinimalCard from "@/components/ui/CultMinimalCard";
export default () => <CultMinimalCard />;`,
  'cult-texture-button': `import CultTextureButton from "@/components/ui/CultTextureButton";
export default () => <CultTextureButton />;`,
  'cult-neumorph-button': `import CultNeumorphButton from "@/components/ui/CultNeumorphButton";
export default () => <CultNeumorphButton />;`,
  'cult-popover-form': `import CultPopoverForm from "@/components/ui/CultPopoverForm";
export default () => <CultPopoverForm />;`,
  'cult-terminal-anim': `import CultTerminalAnim from "@/components/ui/CultTerminalAnim";
export default () => <CultTerminalAnim />;`,
  'cult-typewriter': `import CultTypewriter from "@/components/ui/CultTypewriter";
export default () => <CultTypewriter />;`,
  'cult-circuit-board': `import CultCircuitBoard from "@/components/ui/CultCircuitBoard";
export default () => <CultCircuitBoard />;`,
  'cult-distorted-glass': `import CultDistortedGlass from "@/components/ui/CultDistortedGlass";
export default () => <CultDistortedGlass />;`,
  'cult-edge-blur': `import CultEdgeBlur from "@/components/ui/CultEdgeBlur";
export default () => <CultEdgeBlur />;`,
  'cult-logo-carousel': `import CultLogoCarousel from "@/components/ui/CultLogoCarousel";
export default () => <CultLogoCarousel />;`,
  'fuma-banner': `import FumaBanner from "@/components/ui/FumaBanner";
export default () => <FumaBanner />;`,
  'fuma-cards': `import FumaCards from "@/components/ui/FumaCards";
export default () => <FumaCards />;`,
  'fuma-github-info': `import FumaGithubInfo from "@/components/ui/FumaGithubInfo";
export default () => <FumaGithubInfo />;`,
  'fuma-inline-toc': `import FumaInlineToc from "@/components/ui/FumaInlineToc";
export default () => <FumaInlineToc />;`,
  'fuma-tabs': `import FumaTabs from "@/components/ui/FumaTabs";
export default () => <FumaTabs />;`,
  'fuma-heading-anchor': `import FumaHeadingAnchor from "@/components/ui/FumaHeadingAnchor";
export default () => <FumaHeadingAnchor />;`,
  'coss-alert': `import CossAlert from "@/components/ui/CossAlert";
export default () => <CossAlert />;`,
  'coss-breadcrumb': `import CossBreadcrumb from "@/components/ui/CossBreadcrumb";
export default () => <CossBreadcrumb />;`,
  'coss-empty-state': `import CossEmptyState from "@/components/ui/CossEmptyState";
export default () => <CossEmptyState />;`,
  'coss-meter': `import CossMeter from "@/components/ui/CossMeter";
export default () => <CossMeter />;`,
  'coss-number-field': `import CossNumberField from "@/components/ui/CossNumberField";
export default () => <CossNumberField />;`,
  'coss-otp-field': `import CossOtpField from "@/components/ui/CossOtpField";
export default () => <CossOtpField />;`,
  'animata-ai-button': `import AnimataAiButton from "@/components/ui/AnimataAiButton";
export default () => <AnimataAiButton />;`,
  'animata-duolingo-button': `import AnimataDuolingoButton from "@/components/ui/AnimataDuolingoButton";
export default () => <AnimataDuolingoButton />;`,
  'animata-flip-words': `import AnimataFlipWords from "@/components/ui/AnimataFlipWords";
export default () => <AnimataFlipWords />;`,
  'animata-progress-ring': `import AnimataProgressRing from "@/components/ui/AnimataProgressRing";
export default () => <AnimataProgressRing />;`,
  'animata-swipe-button': `import AnimataSwipeButton from "@/components/ui/AnimataSwipeButton";
export default () => <AnimataSwipeButton />;`,
  'animata-ticker-text': `import AnimataTickerText from "@/components/ui/AnimataTickerText";
export default () => <AnimataTickerText />;`,
  'smooth-power-slider': `import SmoothPowerSlider from "@/components/ui/SmoothPowerSlider";
export default () => <SmoothPowerSlider />;`,
  'smooth-clip-reveal': `import SmoothClipReveal from "@/components/ui/SmoothClipReveal";
export default () => <SmoothClipReveal />;`,
  'smooth-tag-group': `import SmoothTagGroup from "@/components/ui/SmoothTagGroup";
export default () => <SmoothTagGroup />;`,
  'smooth-review-card': `import SmoothReviewCard from "@/components/ui/SmoothReviewCard";
export default () => <SmoothReviewCard />;`,
  'smooth-copy-pill': `import SmoothCopyPill from "@/components/ui/SmoothCopyPill";
export default () => <SmoothCopyPill />;`,
  'smooth-status-switch': `import SmoothStatusSwitch from "@/components/ui/SmoothStatusSwitch";
export default () => <SmoothStatusSwitch />;`,
  'fuma-accordion': `import FumaAccordion from "@/components/ui/FumaAccordion";
export default () => <FumaAccordion />;`,
  'fuma-code-block': `import FumaCodeBlock from "@/components/ui/FumaCodeBlock";
export default () => <FumaCodeBlock />;`,
  'fuma-files': `import FumaFiles from "@/components/ui/FumaFiles";
export default () => <FumaFiles />;`,
  'fuma-image-zoom': `import FumaImageZoom from "@/components/ui/FumaImageZoom";
export default () => <FumaImageZoom />;`,
  'fuma-search-dialog': `import FumaSearchDialog from "@/components/ui/FumaSearchDialog";
export default () => <FumaSearchDialog />;`,
  'fuma-sidebar-nav': `import FumaSidebarNav from "@/components/ui/FumaSidebarNav";
export default () => <FumaSidebarNav />;`,
  'fuma-badge-row': `import FumaBadgeRow from "@/components/ui/FumaBadgeRow";
export default () => <FumaBadgeRow />;`,
  'fuma-page-pager': `import FumaPagePager from "@/components/ui/FumaPagePager";
export default () => <FumaPagePager />;`,
  'fuma-note-card': `import FumaNoteCard from "@/components/ui/FumaNoteCard";
export default () => <FumaNoteCard />;`,
  'shader-silk-wave': `import ShaderSilkWave from "@/components/ui/ShaderSilkWave";
export default () => <ShaderSilkWave />;`,
  'shader-prism-orb': `import ShaderPrismOrb from "@/components/ui/ShaderPrismOrb";
export default () => <ShaderPrismOrb />;`,
  'atomic-sticker-peel': `import AtomicStickerPeel from "@/components/ui/AtomicStickerPeel";
export default () => <AtomicStickerPeel />;`,
  'atomic-rotating-word': `import AtomicRotatingWord from "@/components/ui/AtomicRotatingWord";
export default () => <AtomicRotatingWord />;`,
  'atomic-about-panel': `import AtomicAboutPanel from "@/components/ui/AtomicAboutPanel";
export default () => <AtomicAboutPanel />;`,
  'atomic-stage-card': `import AtomicStageCard from "@/components/ui/AtomicStageCard";
export default () => <AtomicStageCard />;`,
  'twenty-first-bookmark': `import TwentyFirstBookmark from "@/components/ui/TwentyFirstBookmark";
export default () => <TwentyFirstBookmark />;`,
  'twenty-first-kpi-grid': `import TwentyFirstKpiGrid from "@/components/ui/TwentyFirstKpiGrid";
export default () => <TwentyFirstKpiGrid />;`,
  'twenty-first-feature-row': `import TwentyFirstFeatureRow from "@/components/ui/TwentyFirstFeatureRow";
export default () => <TwentyFirstFeatureRow />;`,
  'twenty-first-cmd-pill': `import TwentyFirstCmdPill from "@/components/ui/TwentyFirstCmdPill";
export default () => <TwentyFirstCmdPill />;`,
  'twenty-first-avatar-chip': `import TwentyFirstAvatarChip from "@/components/ui/TwentyFirstAvatarChip";
export default () => <TwentyFirstAvatarChip />;`,
  'kibo-calendar': `import KiboCalendar from "@/components/ui/KiboCalendar";
export default () => <KiboCalendar />;`,
  'kibo-editor': `import KiboEditor from "@/components/ui/KiboEditor";
export default () => <KiboEditor />;`,
  'kibo-image-crop': `import KiboImageCrop from "@/components/ui/KiboImageCrop";
export default () => <KiboImageCrop />;`,
  'kibo-image-zoom': `import KiboImageZoom from "@/components/ui/KiboImageZoom";
export default () => <KiboImageZoom />;`,
  'kibo-list': `import KiboList from "@/components/ui/KiboList";
export default () => <KiboList />;`,
  'kibo-reel': `import KiboReel from "@/components/ui/KiboReel";
export default () => <KiboReel />;`,
  'kibo-table': `import KiboTable from "@/components/ui/KiboTable";
export default () => <KiboTable />;`,
  'kibo-video-player': `import KiboVideoPlayer from "@/components/ui/KiboVideoPlayer";
export default () => <KiboVideoPlayer />;`,
  'magic-animated-gradient-text': `import MagicAnimatedGradientText from "@/components/ui/MagicAnimatedGradientText";
export default () => <MagicAnimatedGradientText />;`,
  'magic-animated-theme-toggler': `import MagicAnimatedThemeToggler from "@/components/ui/MagicAnimatedThemeToggler";
export default () => <MagicAnimatedThemeToggler />;`,
  'magic-aurora-text': `import MagicAuroraText from "@/components/ui/MagicAuroraText";
export default () => <MagicAuroraText />;`,
  'magic-backlight': `import MagicBacklight from "@/components/ui/MagicBacklight";
export default () => <MagicBacklight />;`,
  'magic-blur-fade': `import MagicBlurFade from "@/components/ui/MagicBlurFade";
export default () => <MagicBlurFade />;`,
  'magic-tweet-card': `import MagicTweetCard from "@/components/ui/MagicTweetCard";
export default () => <MagicTweetCard />;`,
  'magic-comic-text': `import MagicComicText from "@/components/ui/MagicComicText";
export default () => <MagicComicText />;`,
  'magic-confetti': `import MagicConfetti from "@/components/ui/MagicConfetti";
export default () => <MagicConfetti />;`,
  'magic-dotted-map': `import MagicDottedMap from "@/components/ui/MagicDottedMap";
export default () => <MagicDottedMap />;`,
  'magic-particles': `import MagicParticles from "@/components/ui/MagicParticles";
export default () => <MagicParticles />;`,
  'magic-dither': `import MagicDither from "@/components/ui/MagicDither";
export default () => <MagicDither />;`,
  'magic-glyph-matrix': `import MagicGlyphMatrix from "@/components/ui/MagicGlyphMatrix";
export default () => <MagicGlyphMatrix />;`,
  'magic-hero-video-dialog': `import MagicHeroVideoDialog from "@/components/ui/MagicHeroVideoDialog";
export default () => <MagicHeroVideoDialog />;`,
  'magic-icon-cloud': `import MagicIconCloud from "@/components/ui/MagicIconCloud";
export default () => <MagicIconCloud />;`,
  'magic-interactive-hover-button': `import MagicInteractiveHoverButton from "@/components/ui/MagicInteractiveHoverButton";
export default () => <MagicInteractiveHoverButton />;`,
  'magic-kinetic-text': `import MagicKineticText from "@/components/ui/MagicKineticText";
export default () => <MagicKineticText />;`,
  'magic-spotlight-card': `import MagicSpotlightCard from "@/components/ui/MagicSpotlightCard";
export default () => <MagicSpotlightCard />;`,
  'magic-neon-card': `import MagicNeonCard from "@/components/ui/MagicNeonCard";
export default () => <MagicNeonCard />;`,
  'magic-pixel-image': `import MagicPixelImage from "@/components/ui/MagicPixelImage";
export default () => <MagicPixelImage />;`,
  'magic-rainbow-button': `import MagicRainbowButton from "@/components/ui/MagicRainbowButton";
export default () => <MagicRainbowButton />;`,
  'magic-shine-border': `import MagicShineBorder from "@/components/ui/MagicShineBorder";
export default () => <MagicShineBorder />;`,
  'magic-text-reveal': `import MagicTextReveal from "@/components/ui/MagicTextReveal";
export default () => <MagicTextReveal />;`,
  'magic-smooth-cursor': `import MagicSmoothCursor from "@/components/ui/MagicSmoothCursor";
export default () => <MagicSmoothCursor />;`,
  'magic-video-text': `import MagicVideoText from "@/components/ui/MagicVideoText";
export default () => <MagicVideoText />;`,
  'coss-autocomplete': `import CossAutocomplete from "@/components/ui/CossAutocomplete";
export default () => <CossAutocomplete />;`,
  'coss-checkbox-group': `import CossCheckboxGroup from "@/components/ui/CossCheckboxGroup";
export default () => <CossCheckboxGroup />;`,
  'coss-collapsible': `import CossCollapsible from "@/components/ui/CossCollapsible";
export default () => <CossCollapsible />;`,
  'coss-composer': `import CossComposer from "@/components/ui/CossComposer";
export default () => <CossComposer />;`,
  'coss-context-menu': `import CossContextMenu from "@/components/ui/CossContextMenu";
export default () => <CossContextMenu />;`,
  'coss-frame': `import CossFrame from "@/components/ui/CossFrame";
export default () => <CossFrame />;`,
  'coss-input-group': `import CossInputGroup from "@/components/ui/CossInputGroup";
export default () => <CossInputGroup />;`,
  'coss-toggle-group': `import CossToggleGroup from "@/components/ui/CossToggleGroup";
export default () => <CossToggleGroup />;`,
  'coss-alert-dialog': `import CossAlertDialog from "@/components/ui/CossAlertDialog";
export default () => <CossAlertDialog />;`,
  'coss-fieldset': `import CossFieldset from "@/components/ui/CossFieldset";
export default () => <CossFieldset />;`,
  'coss-form': `import CossForm from "@/components/ui/CossForm";
export default () => <CossForm />;`,
  'coss-menu': `import CossMenu from "@/components/ui/CossMenu";
export default () => <CossMenu />;`,
  'coss-preview-card': `import CossPreviewCard from "@/components/ui/CossPreviewCard";
export default () => <CossPreviewCard />;`,
  'coss-radio-group': `import CossRadioGroup from "@/components/ui/CossRadioGroup";
export default () => <CossRadioGroup />;`,
  'coss-scroll-area': `import CossScrollArea from "@/components/ui/CossScrollArea";
export default () => <CossScrollArea />;`,
  'coss-sheet': `import CossSheet from "@/components/ui/CossSheet";
export default () => <CossSheet />;`,
  'coss-sidebar': `import CossSidebar from "@/components/ui/CossSidebar";
export default () => <CossSidebar />;`,
  'coss-toolbar': `import CossToolbar from "@/components/ui/CossToolbar";
export default () => <CossToolbar />;`,
  'twenty-first-aurora-bg': `import TwentyFirstAuroraBg from "@/components/ui/TwentyFirstAuroraBg";
export default () => <TwentyFirstAuroraBg />;`,
  'twenty-first-circle-progress': `import TwentyFirstCircleProgress from "@/components/ui/TwentyFirstCircleProgress";
export default () => <TwentyFirstCircleProgress />;`,
  'twenty-first-copy-prompt': `import TwentyFirstCopyPrompt from "@/components/ui/TwentyFirstCopyPrompt";
export default () => <TwentyFirstCopyPrompt />;`,
  'twenty-first-error-page': `import TwentyFirstErrorPage from "@/components/ui/TwentyFirstErrorPage";
export default () => <TwentyFirstErrorPage />;`,
  'twenty-first-fullscreen-btn': `import TwentyFirstFullscreenBtn from "@/components/ui/TwentyFirstFullscreenBtn";
export default () => <TwentyFirstFullscreenBtn />;`,
  'twenty-first-github-stars': `import TwentyFirstGithubStars from "@/components/ui/TwentyFirstGithubStars";
export default () => <TwentyFirstGithubStars />;`,
  'twenty-first-hero-pill': `import TwentyFirstHeroPill from "@/components/ui/TwentyFirstHeroPill";
export default () => <TwentyFirstHeroPill />;`,
  'twenty-first-multiselect': `import TwentyFirstMultiselect from "@/components/ui/TwentyFirstMultiselect";
export default () => <TwentyFirstMultiselect />;`,
  'twenty-first-newsletter': `import TwentyFirstNewsletter from "@/components/ui/TwentyFirstNewsletter";
export default () => <TwentyFirstNewsletter />;`,
  'twenty-first-resizable': `import TwentyFirstResizable from "@/components/ui/TwentyFirstResizable";
export default () => <TwentyFirstResizable />;`,
  'kokonut-account-card': `import KokonutAccountCard from "@/components/ui/KokonutAccountCard";
export default () => <KokonutAccountCard />;`,
  'kokonut-apple-activity': `import KokonutAppleActivity from "@/components/ui/KokonutAppleActivity";
export default () => <KokonutAppleActivity />;`,
  'kokonut-attract-button': `import KokonutAttractButton from "@/components/ui/KokonutAttractButton";
export default () => <KokonutAttractButton />;`,
  'kokonut-boarding-pass': `import KokonutBoardingPass from "@/components/ui/KokonutBoardingPass";
export default () => <KokonutBoardingPass />;`,
  'kokonut-break-glass': `import KokonutBreakGlass from "@/components/ui/KokonutBreakGlass";
export default () => <KokonutBreakGlass />;`,
  'cult-apple-keyboard': `import CultAppleKeyboard from "@/components/ui/CultAppleKeyboard";
export default () => <CultAppleKeyboard />;`,
  'cult-apple-watch': `import CultAppleWatch from "@/components/ui/CultAppleWatch";
export default () => <CultAppleWatch />;`,
  'cult-folded-card': `import CultFoldedCard from "@/components/ui/CultFoldedCard";
export default () => <CultFoldedCard />;`,
  'cult-halo-notification': `import CultHaloNotification from "@/components/ui/CultHaloNotification";
export default () => <CultHaloNotification />;`,
  'cult-grid-beam': `import CultGridBeam from "@/components/ui/CultGridBeam";
export default () => <CultGridBeam />;`,
  'animata-blurry-blob': `import AnimataBlurryBlob from "@/components/ui/AnimataBlurryBlob";
export default () => <AnimataBlurryBlob />;`,
  'animata-follow-button': `import AnimataFollowButton from "@/components/ui/AnimataFollowButton";
export default () => <AnimataFollowButton />;`,
  'animata-slide-arrow': `import AnimataSlideArrow from "@/components/ui/AnimataSlideArrow";
export default () => <AnimataSlideArrow />;`,
  'animata-blur-stack': `import AnimataBlurStack from "@/components/ui/AnimataBlurStack";
export default () => <AnimataBlurStack />;`,
  'animata-swap-text-card': `import AnimataSwapTextCard from "@/components/ui/AnimataSwapTextCard";
export default () => <AnimataSwapTextCard />;`,
  'interactive-orb-canvas': `import InteractiveOrbCanvas from "@/components/ui/InteractiveOrbCanvas";
export default () => <InteractiveOrbCanvas />;`,
  'elastic-audio-deck': `import ElasticAudioDeck from "@/components/ui/ElasticAudioDeck";
export default () => <ElasticAudioDeck />;`,
  'magnetic-command-palette': `import MagneticCommandPalette from "@/components/ui/MagneticCommandPalette";
export default () => <MagneticCommandPalette />;`,
  'spring-kanban-workspace': `import SpringKanbanWorkspace from "@/components/ui/SpringKanbanWorkspace";
export default () => <SpringKanbanWorkspace />;`,
  'interactive-chart-studio': `import InteractiveChartStudio from "@/components/ui/InteractiveChartStudio";
export default () => <InteractiveChartStudio />;`,
  'liquid-glass-dock-pro': `import LiquidGlassDockPro from "@/components/ui/LiquidGlassDockPro";
export default () => <LiquidGlassDockPro />;`,
  'morphing-filter-drawer': `import MorphingFilterDrawer from "@/components/ui/MorphingFilterDrawer";
export default () => <MorphingFilterDrawer />;`,
  'interactive-credit-card-3d': `import InteractiveCreditCard3D from "@/components/ui/InteractiveCreditCard3D";
export default () => <InteractiveCreditCard3D />;`,
  'gyroscope-cursor': `import GyroscopeCursor from "@/components/ui/GyroscopeCursor";

export default function Example() {
  return (
    <GyroscopeCursor showAngle accentTip className="grid h-64 place-items-center rounded-3xl border border-[var(--border)] bg-[var(--surface)]">
      <p className="text-sm text-[var(--text-secondary)]">Move across this floor</p>
    </GyroscopeCursor>
  );
}`,
};

export function getComponentUsage(slug) {
  return componentUsage[slug] || null;
}
