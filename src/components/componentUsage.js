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
  'lw-3d-animated-pin': "import Lw3dAnimatedPinShowcase from \"@/components/ui/Lw3dAnimatedPinShowcase\";\n\nexport default function Demo() {\n  return <Lw3dAnimatedPinShowcase />;\n}",
  'lw-3d-arc-carousel': "import Lw3dArcCarouselShowcase from \"@/components/ui/Lw3dArcCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dArcCarouselShowcase />;\n}",
  'lw-3d-bend-carousel': "import Lw3dBendCarouselShowcase from \"@/components/ui/Lw3dBendCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dBendCarouselShowcase />;\n}",
  'lw-3d-cards-carousel': "import Lw3dCardsCarouselShowcase from \"@/components/ui/Lw3dCardsCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dCardsCarouselShowcase />;\n}",
  'lw-3d-carousel': "import Lw3dCarouselShowcase from \"@/components/ui/Lw3dCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dCarouselShowcase />;\n}",
  'lw-3d-holographic-deck': "import Lw3dHolographicDeckShowcase from \"@/components/ui/Lw3dHolographicDeckShowcase\";\n\nexport default function Demo() {\n  return <Lw3dHolographicDeckShowcase />;\n}",
  'lw-3d-hover-gallery': "import Lw3dHoverGalleryShowcase from \"@/components/ui/Lw3dHoverGalleryShowcase\";\n\nexport default function Demo() {\n  return <Lw3dHoverGalleryShowcase />;\n}",
  'lw-3d-image-carousel': "import Lw3dImageCarouselShowcase from \"@/components/ui/Lw3dImageCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dImageCarouselShowcase />;\n}",
  'lw-3d-image-gallery': "import Lw3dImageGalleryShowcase from \"@/components/ui/Lw3dImageGalleryShowcase\";\n\nexport default function Demo() {\n  return <Lw3dImageGalleryShowcase />;\n}",
  'lw-3d-image-pageflip': "import Lw3dImagePageflipShowcase from \"@/components/ui/Lw3dImagePageflipShowcase\";\n\nexport default function Demo() {\n  return <Lw3dImagePageflipShowcase />;\n}",
  'lw-3d-image-ring': "import Lw3dImageRingShowcase from \"@/components/ui/Lw3dImageRingShowcase\";\n\nexport default function Demo() {\n  return <Lw3dImageRingShowcase />;\n}",
  'lw-3d-image-slider': "import Lw3dImageSliderShowcase from \"@/components/ui/Lw3dImageSliderShowcase\";\n\nexport default function Demo() {\n  return <Lw3dImageSliderShowcase />;\n}",
  'lw-3d-marquee': "import Lw3dMarqueeShowcase from \"@/components/ui/Lw3dMarqueeShowcase\";\n\nexport default function Demo() {\n  return <Lw3dMarqueeShowcase />;\n}",
  'lw-3d-marquee-with-custom-components': "import Lw3dMarqueeWithCustomComponentsShowcase from \"@/components/ui/Lw3dMarqueeWithCustomComponentsShowcase\";\n\nexport default function Demo() {\n  return <Lw3dMarqueeWithCustomComponentsShowcase />;\n}",
  'lw-3d-model-viewer': "import Lw3dModelViewerShowcase from \"@/components/ui/Lw3dModelViewerShowcase\";\n\nexport default function Demo() {\n  return <Lw3dModelViewerShowcase />;\n}",
  'lw-3d-perspective-card': "import Lw3dPerspectiveCardShowcase from \"@/components/ui/Lw3dPerspectiveCardShowcase\";\n\nexport default function Demo() {\n  return <Lw3dPerspectiveCardShowcase />;\n}",
  'lw-3d-rotating-carousel': "import Lw3dRotatingCarouselShowcase from \"@/components/ui/Lw3dRotatingCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dRotatingCarouselShowcase />;\n}",
  'lw-3d-scroll-trigger': "import Lw3dScrollTriggerShowcase from \"@/components/ui/Lw3dScrollTriggerShowcase\";\n\nexport default function Demo() {\n  return <Lw3dScrollTriggerShowcase />;\n}",
  'lw-3d-showcase-carousel': "import Lw3dShowcaseCarouselShowcase from \"@/components/ui/Lw3dShowcaseCarouselShowcase\";\n\nexport default function Demo() {\n  return <Lw3dShowcaseCarouselShowcase />;\n}",
  'lw-3d-slider': "import Lw3dSliderShowcase from \"@/components/ui/Lw3dSliderShowcase\";\n\nexport default function Demo() {\n  return <Lw3dSliderShowcase />;\n}",
  'lw-3d-smokey-frame': "import Lw3dSmokeyFrameShowcase from \"@/components/ui/Lw3dSmokeyFrameShowcase\";\n\nexport default function Demo() {\n  return <Lw3dSmokeyFrameShowcase />;\n}",
  'lw-3d-twisting-gallery': "import Lw3dTwistingGalleryShowcase from \"@/components/ui/Lw3dTwistingGalleryShowcase\";\n\nexport default function Demo() {\n  return <Lw3dTwistingGalleryShowcase />;\n}",
  'lw-accordion': "import LwAccordionShowcase from \"@/components/ui/LwAccordionShowcase\";\n\nexport default function Demo() {\n  return <LwAccordionShowcase />;\n}",
  'lw-add-to-cart-button': "import LwAddToCartButtonShowcase from \"@/components/ui/LwAddToCartButtonShowcase\";\n\nexport default function Demo() {\n  return <LwAddToCartButtonShowcase />;\n}",
  'lw-ai-aurora-blob': "import LwAiAuroraBlobShowcase from \"@/components/ui/LwAiAuroraBlobShowcase\";\n\nexport default function Demo() {\n  return <LwAiAuroraBlobShowcase />;\n}",
  'lw-ai-code-block': "import LwAiCodeBlockShowcase from \"@/components/ui/LwAiCodeBlockShowcase\";\n\nexport default function Demo() {\n  return <LwAiCodeBlockShowcase />;\n}",
  'lw-ai-fluid-blob': "import LwAiFluidBlobShowcase from \"@/components/ui/LwAiFluidBlobShowcase\";\n\nexport default function Demo() {\n  return <LwAiFluidBlobShowcase />;\n}",
  'lw-ai-gooey-blob': "import LwAiGooeyBlobShowcase from \"@/components/ui/LwAiGooeyBlobShowcase\";\n\nexport default function Demo() {\n  return <LwAiGooeyBlobShowcase />;\n}",
  'lw-ai-loading-state': "import LwAiLoadingStateShowcase from \"@/components/ui/LwAiLoadingStateShowcase\";\n\nexport default function Demo() {\n  return <LwAiLoadingStateShowcase />;\n}",
  'lw-ai-prompt': "import LwAiPromptShowcase from \"@/components/ui/LwAiPromptShowcase\";\n\nexport default function Demo() {\n  return <LwAiPromptShowcase />;\n}",
  'lw-ai-prompt-bar': "import LwAiPromptBarShowcase from \"@/components/ui/LwAiPromptBarShowcase\";\n\nexport default function Demo() {\n  return <LwAiPromptBarShowcase />;\n}",
  'lw-ai-sidebar': "import LwAiSidebarShowcase from \"@/components/ui/LwAiSidebarShowcase\";\n\nexport default function Demo() {\n  return <LwAiSidebarShowcase />;\n}",
  'lw-ai-usage-chart': "import LwAiUsageChartShowcase from \"@/components/ui/LwAiUsageChartShowcase\";\n\nexport default function Demo() {\n  return <LwAiUsageChartShowcase />;\n}",
  'lw-alert': "import LwAlertShowcase from \"@/components/ui/LwAlertShowcase\";\n\nexport default function Demo() {\n  return <LwAlertShowcase />;\n}",
  'lw-alert-dialog': "import LwAlertDialogShowcase from \"@/components/ui/LwAlertDialogShowcase\";\n\nexport default function Demo() {\n  return <LwAlertDialogShowcase />;\n}",
  'lw-angled-slider': "import LwAngledSliderShowcase from \"@/components/ui/LwAngledSliderShowcase\";\n\nexport default function Demo() {\n  return <LwAngledSliderShowcase />;\n}",
  'lw-animated-blob-background': "import LwAnimatedBlobBackgroundShowcase from \"@/components/ui/LwAnimatedBlobBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedBlobBackgroundShowcase />;\n}",
  'lw-animated-bubble-particles': "import LwAnimatedBubbleParticlesShowcase from \"@/components/ui/LwAnimatedBubbleParticlesShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedBubbleParticlesShowcase />;\n}",
  'lw-animated-cart-button': "import LwAnimatedCartButtonShowcase from \"@/components/ui/LwAnimatedCartButtonShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedCartButtonShowcase />;\n}",
  'lw-animated-copy-button': "import LwAnimatedCopyButtonShowcase from \"@/components/ui/LwAnimatedCopyButtonShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedCopyButtonShowcase />;\n}",
  'lw-animated-fire-glow': "import LwAnimatedFireGlowShowcase from \"@/components/ui/LwAnimatedFireGlowShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedFireGlowShowcase />;\n}",
  'lw-animated-flow': "import LwAnimatedFlowShowcase from \"@/components/ui/LwAnimatedFlowShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedFlowShowcase />;\n}",
  'lw-animated-glassy': "import LwAnimatedGlassyShowcase from \"@/components/ui/LwAnimatedGlassyShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedGlassyShowcase />;\n}",
  'lw-animated-grain': "import LwAnimatedGrainShowcase from \"@/components/ui/LwAnimatedGrainShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedGrainShowcase />;\n}",
  'lw-animated-meteors-link': "import LwAnimatedMeteorsLinkShowcase from \"@/components/ui/LwAnimatedMeteorsLinkShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedMeteorsLinkShowcase />;\n}",
  'lw-animated-notification': "import LwAnimatedNotificationShowcase from \"@/components/ui/LwAnimatedNotificationShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedNotificationShowcase />;\n}",
  'lw-animated-ocean-waves': "import LwAnimatedOceanWavesShowcase from \"@/components/ui/LwAnimatedOceanWavesShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedOceanWavesShowcase />;\n}",
  'lw-animated-particles': "import LwAnimatedParticlesShowcase from \"@/components/ui/LwAnimatedParticlesShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedParticlesShowcase />;\n}",
  'lw-animated-prism': "import LwAnimatedPrismShowcase from \"@/components/ui/LwAnimatedPrismShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedPrismShowcase />;\n}",
  'lw-animated-range-input': "import LwAnimatedRangeInputShowcase from \"@/components/ui/LwAnimatedRangeInputShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedRangeInputShowcase />;\n}",
  'lw-animated-tooltip': "import LwAnimatedTooltipShowcase from \"@/components/ui/LwAnimatedTooltipShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedTooltipShowcase />;\n}",
  'lw-animated-veil': "import LwAnimatedVeilShowcase from \"@/components/ui/LwAnimatedVeilShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedVeilShowcase />;\n}",
  'lw-animated-wave': "import LwAnimatedWaveShowcase from \"@/components/ui/LwAnimatedWaveShowcase\";\n\nexport default function Demo() {\n  return <LwAnimatedWaveShowcase />;\n}",
  'lw-antigravity-background': "import LwAntigravityBackgroundShowcase from \"@/components/ui/LwAntigravityBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwAntigravityBackgroundShowcase />;\n}",
  'lw-apple-dock': "import LwAppleDockShowcase from \"@/components/ui/LwAppleDockShowcase\";\n\nexport default function Demo() {\n  return <LwAppleDockShowcase />;\n}",
  'lw-ascii-wave': "import LwAsciiWaveShowcase from \"@/components/ui/LwAsciiWaveShowcase\";\n\nexport default function Demo() {\n  return <LwAsciiWaveShowcase />;\n}",
  'lw-aspect-ratio': "import LwAspectRatioShowcase from \"@/components/ui/LwAspectRatioShowcase\";\n\nexport default function Demo() {\n  return <LwAspectRatioShowcase />;\n}",
  'lw-aurora-background': "import LwAuroraBackgroundShowcase from \"@/components/ui/LwAuroraBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwAuroraBackgroundShowcase />;\n}",
  'lw-aurora-shader': "import LwAuroraShaderShowcase from \"@/components/ui/LwAuroraShaderShowcase\";\n\nexport default function Demo() {\n  return <LwAuroraShaderShowcase />;\n}",
  'lw-aurora-text-effect': "import LwAuroraTextEffectShowcase from \"@/components/ui/LwAuroraTextEffectShowcase\";\n\nexport default function Demo() {\n  return <LwAuroraTextEffectShowcase />;\n}",
  'lw-avatar': "import LwAvatarShowcase from \"@/components/ui/LwAvatarShowcase\";\n\nexport default function Demo() {\n  return <LwAvatarShowcase />;\n}",
  'lw-badge': "import LwBadgeShowcase from \"@/components/ui/LwBadgeShowcase\";\n\nexport default function Demo() {\n  return <LwBadgeShowcase />;\n}",
  'lw-badge-burst': "import LwBadgeBurstShowcase from \"@/components/ui/LwBadgeBurstShowcase\";\n\nexport default function Demo() {\n  return <LwBadgeBurstShowcase />;\n}",
  'lw-beam-circle': "import LwBeamCircleShowcase from \"@/components/ui/LwBeamCircleShowcase\";\n\nexport default function Demo() {\n  return <LwBeamCircleShowcase />;\n}",
  'lw-beam-flow': "import LwBeamFlowShowcase from \"@/components/ui/LwBeamFlowShowcase\";\n\nexport default function Demo() {\n  return <LwBeamFlowShowcase />;\n}",
  'lw-beam-grid-background': "import LwBeamGridBackgroundShowcase from \"@/components/ui/LwBeamGridBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwBeamGridBackgroundShowcase />;\n}",
  'lw-bend-wall': "import LwBendWallShowcase from \"@/components/ui/LwBendWallShowcase\";\n\nexport default function Demo() {\n  return <LwBendWallShowcase />;\n}",
  'lw-bento-grid': "import LwBentoGridShowcase from \"@/components/ui/LwBentoGridShowcase\";\n\nexport default function Demo() {\n  return <LwBentoGridShowcase />;\n}",
  'lw-bookmark-button': "import LwBookmarkButtonShowcase from \"@/components/ui/LwBookmarkButtonShowcase\";\n\nexport default function Demo() {\n  return <LwBookmarkButtonShowcase />;\n}",
  'lw-border-beam': "import LwBorderBeamShowcase from \"@/components/ui/LwBorderBeamShowcase\";\n\nexport default function Demo() {\n  return <LwBorderBeamShowcase />;\n}",
  'lw-breadcrumb': "import LwBreadcrumbShowcase from \"@/components/ui/LwBreadcrumbShowcase\";\n\nexport default function Demo() {\n  return <LwBreadcrumbShowcase />;\n}",
  'lw-button': "import LwButtonShowcase from \"@/components/ui/LwButtonShowcase\";\n\nexport default function Demo() {\n  return <LwButtonShowcase />;\n}",
  'lw-calendar': "import LwCalendarShowcase from \"@/components/ui/LwCalendarShowcase\";\n\nexport default function Demo() {\n  return <LwCalendarShowcase />;\n}",
  'lw-canvas-confetti-cursor': "import LwCanvasConfettiCursorShowcase from \"@/components/ui/LwCanvasConfettiCursorShowcase\";\n\nexport default function Demo() {\n  return <LwCanvasConfettiCursorShowcase />;\n}",
  'lw-card': "import LwCardShowcase from \"@/components/ui/LwCardShowcase\";\n\nexport default function Demo() {\n  return <LwCardShowcase />;\n}",
  'lw-card-stack': "import LwCardStackShowcase from \"@/components/ui/LwCardStackShowcase\";\n\nexport default function Demo() {\n  return <LwCardStackShowcase />;\n}",
  'lw-carousel': "import LwCarouselShowcase from \"@/components/ui/LwCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwCarouselShowcase />;\n}",
  'lw-celestial-rays': "import LwCelestialRaysShowcase from \"@/components/ui/LwCelestialRaysShowcase\";\n\nexport default function Demo() {\n  return <LwCelestialRaysShowcase />;\n}",
  'lw-chain-carousel': "import LwChainCarouselShowcase from \"@/components/ui/LwChainCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwChainCarouselShowcase />;\n}",
  'lw-chart': "import LwChartShowcase from \"@/components/ui/LwChartShowcase\";\n\nexport default function Demo() {\n  return <LwChartShowcase />;\n}",
  'lw-checkbox': "import LwCheckboxShowcase from \"@/components/ui/LwCheckboxShowcase\";\n\nexport default function Demo() {\n  return <LwCheckboxShowcase />;\n}",
  'lw-cinematic-scroll': "import LwCinematicScrollShowcase from \"@/components/ui/LwCinematicScrollShowcase\";\n\nexport default function Demo() {\n  return <LwCinematicScrollShowcase />;\n}",
  'lw-circular-carousel': "import LwCircularCarouselShowcase from \"@/components/ui/LwCircularCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwCircularCarouselShowcase />;\n}",
  'lw-code-hover-cards': "import LwCodeHoverCardsShowcase from \"@/components/ui/LwCodeHoverCardsShowcase\";\n\nexport default function Demo() {\n  return <LwCodeHoverCardsShowcase />;\n}",
  'lw-collapsible': "import LwCollapsibleShowcase from \"@/components/ui/LwCollapsibleShowcase\";\n\nexport default function Demo() {\n  return <LwCollapsibleShowcase />;\n}",
  'lw-command': "import LwCommandShowcase from \"@/components/ui/LwCommandShowcase\";\n\nexport default function Demo() {\n  return <LwCommandShowcase />;\n}",
  'lw-component-showcase': "import LwComponentShowcaseShowcase from \"@/components/ui/LwComponentShowcaseShowcase\";\n\nexport default function Demo() {\n  return <LwComponentShowcaseShowcase />;\n}",
  'lw-confetti-button': "import LwConfettiButtonShowcase from \"@/components/ui/LwConfettiButtonShowcase\";\n\nexport default function Demo() {\n  return <LwConfettiButtonShowcase />;\n}",
  'lw-connection-graph': "import LwConnectionGraphShowcase from \"@/components/ui/LwConnectionGraphShowcase\";\n\nexport default function Demo() {\n  return <LwConnectionGraphShowcase />;\n}",
  'lw-contact-card-stack': "import LwContactCardStackShowcase from \"@/components/ui/LwContactCardStackShowcase\";\n\nexport default function Demo() {\n  return <LwContactCardStackShowcase />;\n}",
  'lw-container-scroll': "import LwContainerScrollShowcase from \"@/components/ui/LwContainerScrollShowcase\";\n\nexport default function Demo() {\n  return <LwContainerScrollShowcase />;\n}",
  'lw-context-menu': "import LwContextMenuShowcase from \"@/components/ui/LwContextMenuShowcase\";\n\nexport default function Demo() {\n  return <LwContextMenuShowcase />;\n}",
  'lw-cool-bento-effect': "import LwCoolBentoEffectShowcase from \"@/components/ui/LwCoolBentoEffectShowcase\";\n\nexport default function Demo() {\n  return <LwCoolBentoEffectShowcase />;\n}",
  'lw-cool-slide-gallery': "import LwCoolSlideGalleryShowcase from \"@/components/ui/LwCoolSlideGalleryShowcase\";\n\nexport default function Demo() {\n  return <LwCoolSlideGalleryShowcase />;\n}",
  'lw-cool-theme-toggle': "import LwCoolThemeToggleShowcase from \"@/components/ui/LwCoolThemeToggleShowcase\";\n\nexport default function Demo() {\n  return <LwCoolThemeToggleShowcase />;\n}",
  'lw-copy-button': "import LwCopyButtonShowcase from \"@/components/ui/LwCopyButtonShowcase\";\n\nexport default function Demo() {\n  return <LwCopyButtonShowcase />;\n}",
  'lw-cosmic-dust': "import LwCosmicDustShowcase from \"@/components/ui/LwCosmicDustShowcase\";\n\nexport default function Demo() {\n  return <LwCosmicDustShowcase />;\n}",
  'lw-cosmic-singularity-background': "import LwCosmicSingularityBackgroundShowcase from \"@/components/ui/LwCosmicSingularityBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwCosmicSingularityBackgroundShowcase />;\n}",
  'lw-count-up': "import LwCountUpShowcase from \"@/components/ui/LwCountUpShowcase\";\n\nexport default function Demo() {\n  return <LwCountUpShowcase />;\n}",
  'lw-cube-volume-background': "import LwCubeVolumeBackgroundShowcase from \"@/components/ui/LwCubeVolumeBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwCubeVolumeBackgroundShowcase />;\n}",
  'lw-cyber-hive-background': "import LwCyberHiveBackgroundShowcase from \"@/components/ui/LwCyberHiveBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwCyberHiveBackgroundShowcase />;\n}",
  'lw-delete-button': "import LwDeleteButtonShowcase from \"@/components/ui/LwDeleteButtonShowcase\";\n\nexport default function Demo() {\n  return <LwDeleteButtonShowcase />;\n}",
  'lw-dialog': "import LwDialogShowcase from \"@/components/ui/LwDialogShowcase\";\n\nexport default function Demo() {\n  return <LwDialogShowcase />;\n}",
  'lw-direction-aware-hover': "import LwDirectionAwareHoverShowcase from \"@/components/ui/LwDirectionAwareHoverShowcase\";\n\nexport default function Demo() {\n  return <LwDirectionAwareHoverShowcase />;\n}",
  'lw-dock': "import LwDockShowcase from \"@/components/ui/LwDockShowcase\";\n\nexport default function Demo() {\n  return <LwDockShowcase />;\n}",
  'lw-dot-grid-background': "import LwDotGridBackgroundShowcase from \"@/components/ui/LwDotGridBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwDotGridBackgroundShowcase />;\n}",
  'lw-dot-pattern': "import LwDotPatternShowcase from \"@/components/ui/LwDotPatternShowcase\";\n\nexport default function Demo() {\n  return <LwDotPatternShowcase />;\n}",
  'lw-download-button': "import LwDownloadButtonShowcase from \"@/components/ui/LwDownloadButtonShowcase\";\n\nexport default function Demo() {\n  return <LwDownloadButtonShowcase />;\n}",
  'lw-drag-order-list': "import LwDragOrderListShowcase from \"@/components/ui/LwDragOrderListShowcase\";\n\nexport default function Demo() {\n  return <LwDragOrderListShowcase />;\n}",
  'lw-draggable-reorder-list': "import LwDraggableReorderListShowcase from \"@/components/ui/LwDraggableReorderListShowcase\";\n\nexport default function Demo() {\n  return <LwDraggableReorderListShowcase />;\n}",
  'lw-drawer': "import LwDrawerShowcase from \"@/components/ui/LwDrawerShowcase\";\n\nexport default function Demo() {\n  return <LwDrawerShowcase />;\n}",
  'lw-dropdown-menu': "import LwDropdownMenuShowcase from \"@/components/ui/LwDropdownMenuShowcase\";\n\nexport default function Demo() {\n  return <LwDropdownMenuShowcase />;\n}",
  'lw-dynamic-island': "import LwDynamicIslandShowcase from \"@/components/ui/LwDynamicIslandShowcase\";\n\nexport default function Demo() {\n  return <LwDynamicIslandShowcase />;\n}",
  'lw-dynamic-navigation': "import LwDynamicNavigationShowcase from \"@/components/ui/LwDynamicNavigationShowcase\";\n\nexport default function Demo() {\n  return <LwDynamicNavigationShowcase />;\n}",
  'lw-electro-background': "import LwElectroBackgroundShowcase from \"@/components/ui/LwElectroBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwElectroBackgroundShowcase />;\n}",
  'lw-electro-border': "import LwElectroBorderShowcase from \"@/components/ui/LwElectroBorderShowcase\";\n\nexport default function Demo() {\n  return <LwElectroBorderShowcase />;\n}",
  'lw-ether-waves-background': "import LwEtherWavesBackgroundShowcase from \"@/components/ui/LwEtherWavesBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwEtherWavesBackgroundShowcase />;\n}",
  'lw-evervault-card': "import LwEvervaultCardShowcase from \"@/components/ui/LwEvervaultCardShowcase\";\n\nexport default function Demo() {\n  return <LwEvervaultCardShowcase />;\n}",
  'lw-exclusive-tab': "import LwExclusiveTabShowcase from \"@/components/ui/LwExclusiveTabShowcase\";\n\nexport default function Demo() {\n  return <LwExclusiveTabShowcase />;\n}",
  'lw-expandable-search': "import LwExpandableSearchShowcase from \"@/components/ui/LwExpandableSearchShowcase\";\n\nexport default function Demo() {\n  return <LwExpandableSearchShowcase />;\n}",
  'lw-expandable-search-bar': "import LwExpandableSearchBarShowcase from \"@/components/ui/LwExpandableSearchBarShowcase\";\n\nexport default function Demo() {\n  return <LwExpandableSearchBarShowcase />;\n}",
  'lw-expandable-speed-dial': "import LwExpandableSpeedDialShowcase from \"@/components/ui/LwExpandableSpeedDialShowcase\";\n\nexport default function Demo() {\n  return <LwExpandableSpeedDialShowcase />;\n}",
  'lw-fall-beam-background': "import LwFallBeamBackgroundShowcase from \"@/components/ui/LwFallBeamBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwFallBeamBackgroundShowcase />;\n}",
  'lw-falling-sections': "import LwFallingSectionsShowcase from \"@/components/ui/LwFallingSectionsShowcase\";\n\nexport default function Demo() {\n  return <LwFallingSectionsShowcase />;\n}",
  'lw-fancy-cards': "import LwFancyCardsShowcase from \"@/components/ui/LwFancyCardsShowcase\";\n\nexport default function Demo() {\n  return <LwFancyCardsShowcase />;\n}",
  'lw-feature-folders': "import LwFeatureFoldersShowcase from \"@/components/ui/LwFeatureFoldersShowcase\";\n\nexport default function Demo() {\n  return <LwFeatureFoldersShowcase />;\n}",
  'lw-feedback-widget': "import LwFeedbackWidgetShowcase from \"@/components/ui/LwFeedbackWidgetShowcase\";\n\nexport default function Demo() {\n  return <LwFeedbackWidgetShowcase />;\n}",
  'lw-file-upload': "import LwFileUploadShowcase from \"@/components/ui/LwFileUploadShowcase\";\n\nexport default function Demo() {\n  return <LwFileUploadShowcase />;\n}",
  'lw-fire-shader': "import LwFireShaderShowcase from \"@/components/ui/LwFireShaderShowcase\";\n\nexport default function Demo() {\n  return <LwFireShaderShowcase />;\n}",
  'lw-flip-words': "import LwFlipWordsShowcase from \"@/components/ui/LwFlipWordsShowcase\";\n\nexport default function Demo() {\n  return <LwFlipWordsShowcase />;\n}",
  'lw-floating-label-input': "import LwFloatingLabelInputShowcase from \"@/components/ui/LwFloatingLabelInputShowcase\";\n\nexport default function Demo() {\n  return <LwFloatingLabelInputShowcase />;\n}",
  'lw-fluid-action-panel': "import LwFluidActionPanelShowcase from \"@/components/ui/LwFluidActionPanelShowcase\";\n\nexport default function Demo() {\n  return <LwFluidActionPanelShowcase />;\n}",
  'lw-fluid-button': "import LwFluidButtonShowcase from \"@/components/ui/LwFluidButtonShowcase\";\n\nexport default function Demo() {\n  return <LwFluidButtonShowcase />;\n}",
  'lw-fluid-chrome-background': "import LwFluidChromeBackgroundShowcase from \"@/components/ui/LwFluidChromeBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwFluidChromeBackgroundShowcase />;\n}",
  'lw-fly-through-tunnel': "import LwFlyThroughTunnelShowcase from \"@/components/ui/LwFlyThroughTunnelShowcase\";\n\nexport default function Demo() {\n  return <LwFlyThroughTunnelShowcase />;\n}",
  'lw-flying-bird-3d': "import LwFlyingBird3dShowcase from \"@/components/ui/LwFlyingBird3dShowcase\";\n\nexport default function Demo() {\n  return <LwFlyingBird3dShowcase />;\n}",
  'lw-focus-cards': "import LwFocusCardsShowcase from \"@/components/ui/LwFocusCardsShowcase\";\n\nexport default function Demo() {\n  return <LwFocusCardsShowcase />;\n}",
  'lw-focused-3d-marquee': "import LwFocused3dMarqueeShowcase from \"@/components/ui/LwFocused3dMarqueeShowcase\";\n\nexport default function Demo() {\n  return <LwFocused3dMarqueeShowcase />;\n}",
  'lw-forge-text': "import LwForgeTextShowcase from \"@/components/ui/LwForgeTextShowcase\";\n\nexport default function Demo() {\n  return <LwForgeTextShowcase />;\n}",
  'lw-form': "import LwFormShowcase from \"@/components/ui/LwFormShowcase\";\n\nexport default function Demo() {\n  return <LwFormShowcase />;\n}",
  'lw-glass-coin-carousel': "import LwGlassCoinCarouselShowcase from \"@/components/ui/LwGlassCoinCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwGlassCoinCarouselShowcase />;\n}",
  'lw-glass-folder': "import LwGlassFolderShowcase from \"@/components/ui/LwGlassFolderShowcase\";\n\nexport default function Demo() {\n  return <LwGlassFolderShowcase />;\n}",
  'lw-glass-metal-button': "import LwGlassMetalButtonShowcase from \"@/components/ui/LwGlassMetalButtonShowcase\";\n\nexport default function Demo() {\n  return <LwGlassMetalButtonShowcase />;\n}",
  'lw-glitch-button': "import LwGlitchButtonShowcase from \"@/components/ui/LwGlitchButtonShowcase\";\n\nexport default function Demo() {\n  return <LwGlitchButtonShowcase />;\n}",
  'lw-globe': "import LwGlobeShowcase from \"@/components/ui/LwGlobeShowcase\";\n\nexport default function Demo() {\n  return <LwGlobeShowcase />;\n}",
  'lw-glowing-background': "import LwGlowingBackgroundShowcase from \"@/components/ui/LwGlowingBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwGlowingBackgroundShowcase />;\n}",
  'lw-glowing-cards': "import LwGlowingCardsShowcase from \"@/components/ui/LwGlowingCardsShowcase\";\n\nexport default function Demo() {\n  return <LwGlowingCardsShowcase />;\n}",
  'lw-glowing-lights': "import LwGlowingLightsShowcase from \"@/components/ui/LwGlowingLightsShowcase\";\n\nexport default function Demo() {\n  return <LwGlowingLightsShowcase />;\n}",
  'lw-glowing-lines': "import LwGlowingLinesShowcase from \"@/components/ui/LwGlowingLinesShowcase\";\n\nexport default function Demo() {\n  return <LwGlowingLinesShowcase />;\n}",
  'lw-gooey-cursor': "import LwGooeyCursorShowcase from \"@/components/ui/LwGooeyCursorShowcase\";\n\nexport default function Demo() {\n  return <LwGooeyCursorShowcase />;\n}",
  'lw-gooey-text': "import LwGooeyTextShowcase from \"@/components/ui/LwGooeyTextShowcase\";\n\nexport default function Demo() {\n  return <LwGooeyTextShowcase />;\n}",
  'lw-gradient-background': "import LwGradientBackgroundShowcase from \"@/components/ui/LwGradientBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwGradientBackgroundShowcase />;\n}",
  'lw-gradient-bars': "import LwGradientBarsShowcase from \"@/components/ui/LwGradientBarsShowcase\";\n\nexport default function Demo() {\n  return <LwGradientBarsShowcase />;\n}",
  'lw-gradient-btn-home': "import LwGradientBtnHomeShowcase from \"@/components/ui/LwGradientBtnHomeShowcase\";\n\nexport default function Demo() {\n  return <LwGradientBtnHomeShowcase />;\n}",
  'lw-gradient-button': "import LwGradientButtonShowcase from \"@/components/ui/LwGradientButtonShowcase\";\n\nexport default function Demo() {\n  return <LwGradientButtonShowcase />;\n}",
  'lw-grain-carousel': "import LwGrainCarouselShowcase from \"@/components/ui/LwGrainCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwGrainCarouselShowcase />;\n}",
  'lw-grain-cursor': "import LwGrainCursorShowcase from \"@/components/ui/LwGrainCursorShowcase\";\n\nexport default function Demo() {\n  return <LwGrainCursorShowcase />;\n}",
  'lw-grid-dot-backgrounds': "import LwGridDotBackgroundsShowcase from \"@/components/ui/LwGridDotBackgroundsShowcase\";\n\nexport default function Demo() {\n  return <LwGridDotBackgroundsShowcase />;\n}",
  'lw-halo-gallery': "import LwHaloGalleryShowcase from \"@/components/ui/LwHaloGalleryShowcase\";\n\nexport default function Demo() {\n  return <LwHaloGalleryShowcase />;\n}",
  'lw-hamburger-menu-overlay': "import LwHamburgerMenuOverlayShowcase from \"@/components/ui/LwHamburgerMenuOverlayShowcase\";\n\nexport default function Demo() {\n  return <LwHamburgerMenuOverlayShowcase />;\n}",
  'lw-hanging-id-card': "import LwHangingIdCardShowcase from \"@/components/ui/LwHangingIdCardShowcase\";\n\nexport default function Demo() {\n  return <LwHangingIdCardShowcase />;\n}",
  'lw-helix-carousel': "import LwHelixCarouselShowcase from \"@/components/ui/LwHelixCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwHelixCarouselShowcase />;\n}",
  'lw-hell-background': "import LwHellBackgroundShowcase from \"@/components/ui/LwHellBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwHellBackgroundShowcase />;\n}",
  'lw-hero-parallax': "import LwHeroParallaxShowcase from \"@/components/ui/LwHeroParallaxShowcase\";\n\nexport default function Demo() {\n  return <LwHeroParallaxShowcase />;\n}",
  'lw-holo-button': "import LwHoloButtonShowcase from \"@/components/ui/LwHoloButtonShowcase\";\n\nexport default function Demo() {\n  return <LwHoloButtonShowcase />;\n}",
  'lw-holographic-wave': "import LwHolographicWaveShowcase from \"@/components/ui/LwHolographicWaveShowcase\";\n\nexport default function Demo() {\n  return <LwHolographicWaveShowcase />;\n}",
  'lw-horizontal-scroll': "import LwHorizontalScrollShowcase from \"@/components/ui/LwHorizontalScrollShowcase\";\n\nexport default function Demo() {\n  return <LwHorizontalScrollShowcase />;\n}",
  'lw-hover-card': "import LwHoverCardShowcase from \"@/components/ui/LwHoverCardShowcase\";\n\nexport default function Demo() {\n  return <LwHoverCardShowcase />;\n}",
  'lw-image-reveal': "import LwImageRevealShowcase from \"@/components/ui/LwImageRevealShowcase\";\n\nexport default function Demo() {\n  return <LwImageRevealShowcase />;\n}",
  'lw-image-sliding-marquee': "import LwImageSlidingMarqueeShowcase from \"@/components/ui/LwImageSlidingMarqueeShowcase\";\n\nexport default function Demo() {\n  return <LwImageSlidingMarqueeShowcase />;\n}",
  'lw-image-trail-effect': "import LwImageTrailEffectShowcase from \"@/components/ui/LwImageTrailEffectShowcase\";\n\nexport default function Demo() {\n  return <LwImageTrailEffectShowcase />;\n}",
  'lw-in-view-stagger': "import LwInViewStaggerShowcase from \"@/components/ui/LwInViewStaggerShowcase\";\n\nexport default function Demo() {\n  return <LwInViewStaggerShowcase />;\n}",
  'lw-infinite-drift': "import LwInfiniteDriftShowcase from \"@/components/ui/LwInfiniteDriftShowcase\";\n\nexport default function Demo() {\n  return <LwInfiniteDriftShowcase />;\n}",
  'lw-infinite-drift-2': "import LwInfiniteDrift2Showcase from \"@/components/ui/LwInfiniteDrift2Showcase\";\n\nexport default function Demo() {\n  return <LwInfiniteDrift2Showcase />;\n}",
  'lw-infinite-webgl-scroll': "import LwInfiniteWebglScrollShowcase from \"@/components/ui/LwInfiniteWebglScrollShowcase\";\n\nexport default function Demo() {\n  return <LwInfiniteWebglScrollShowcase />;\n}",
  'lw-input': "import LwInputShowcase from \"@/components/ui/LwInputShowcase\";\n\nexport default function Demo() {\n  return <LwInputShowcase />;\n}",
  'lw-input-otp': "import LwInputOtpShowcase from \"@/components/ui/LwInputOtpShowcase\";\n\nexport default function Demo() {\n  return <LwInputOtpShowcase />;\n}",
  'lw-interactive-card': "import LwInteractiveCardShowcase from \"@/components/ui/LwInteractiveCardShowcase\";\n\nexport default function Demo() {\n  return <LwInteractiveCardShowcase />;\n}",
  'lw-interactive-card-gallery': "import LwInteractiveCardGalleryShowcase from \"@/components/ui/LwInteractiveCardGalleryShowcase\";\n\nexport default function Demo() {\n  return <LwInteractiveCardGalleryShowcase />;\n}",
  'lw-interactive-gradient-card': "import LwInteractiveGradientCardShowcase from \"@/components/ui/LwInteractiveGradientCardShowcase\";\n\nexport default function Demo() {\n  return <LwInteractiveGradientCardShowcase />;\n}",
  'lw-interactive-grid-background': "import LwInteractiveGridBackgroundShowcase from \"@/components/ui/LwInteractiveGridBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwInteractiveGridBackgroundShowcase />;\n}",
  'lw-invoice-printer': "import LwInvoicePrinterShowcase from \"@/components/ui/LwInvoicePrinterShowcase\";\n\nexport default function Demo() {\n  return <LwInvoicePrinterShowcase />;\n}",
  'lw-iphone16-pro': "import LwIphone16ProShowcase from \"@/components/ui/LwIphone16ProShowcase\";\n\nexport default function Demo() {\n  return <LwIphone16ProShowcase />;\n}",
  'lw-kinetic-flow-field': "import LwKineticFlowFieldShowcase from \"@/components/ui/LwKineticFlowFieldShowcase\";\n\nexport default function Demo() {\n  return <LwKineticFlowFieldShowcase />;\n}",
  'lw-knowledge-convergence': "import LwKnowledgeConvergenceShowcase from \"@/components/ui/LwKnowledgeConvergenceShowcase\";\n\nexport default function Demo() {\n  return <LwKnowledgeConvergenceShowcase />;\n}",
  'lw-label': "import LwLabelShowcase from \"@/components/ui/LwLabelShowcase\";\n\nexport default function Demo() {\n  return <LwLabelShowcase />;\n}",
  'lw-layout-grid': "import LwLayoutGridShowcase from \"@/components/ui/LwLayoutGridShowcase\";\n\nexport default function Demo() {\n  return <LwLayoutGridShowcase />;\n}",
  'lw-lens': "import LwLensShowcase from \"@/components/ui/LwLensShowcase\";\n\nexport default function Demo() {\n  return <LwLensShowcase />;\n}",
  'lw-like-button': "import LwLikeButtonShowcase from \"@/components/ui/LwLikeButtonShowcase\";\n\nexport default function Demo() {\n  return <LwLikeButtonShowcase />;\n}",
  'lw-liquid-fluid': "import LwLiquidFluidShowcase from \"@/components/ui/LwLiquidFluidShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidFluidShowcase />;\n}",
  'lw-liquid-glass-alert': "import LwLiquidGlassAlertShowcase from \"@/components/ui/LwLiquidGlassAlertShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassAlertShowcase />;\n}",
  'lw-liquid-glass-alert-dialog': "import LwLiquidGlassAlertDialogShowcase from \"@/components/ui/LwLiquidGlassAlertDialogShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassAlertDialogShowcase />;\n}",
  'lw-liquid-glass-avatar': "import LwLiquidGlassAvatarShowcase from \"@/components/ui/LwLiquidGlassAvatarShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassAvatarShowcase />;\n}",
  'lw-liquid-glass-background': "import LwLiquidGlassBackgroundShowcase from \"@/components/ui/LwLiquidGlassBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassBackgroundShowcase />;\n}",
  'lw-liquid-glass-badge': "import LwLiquidGlassBadgeShowcase from \"@/components/ui/LwLiquidGlassBadgeShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassBadgeShowcase />;\n}",
  'lw-liquid-glass-button': "import LwLiquidGlassButtonShowcase from \"@/components/ui/LwLiquidGlassButtonShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassButtonShowcase />;\n}",
  'lw-liquid-glass-card': "import LwLiquidGlassCardShowcase from \"@/components/ui/LwLiquidGlassCardShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassCardShowcase />;\n}",
  'lw-liquid-glass-chart': "import LwLiquidGlassChartShowcase from \"@/components/ui/LwLiquidGlassChartShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassChartShowcase />;\n}",
  'lw-liquid-glass-checkbox': "import LwLiquidGlassCheckboxShowcase from \"@/components/ui/LwLiquidGlassCheckboxShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassCheckboxShowcase />;\n}",
  'lw-liquid-glass-collapsible': "import LwLiquidGlassCollapsibleShowcase from \"@/components/ui/LwLiquidGlassCollapsibleShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassCollapsibleShowcase />;\n}",
  'lw-liquid-glass-control-center': "import LwLiquidGlassControlCenterShowcase from \"@/components/ui/LwLiquidGlassControlCenterShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassControlCenterShowcase />;\n}",
  'lw-liquid-glass-date-picker': "import LwLiquidGlassDatePickerShowcase from \"@/components/ui/LwLiquidGlassDatePickerShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassDatePickerShowcase />;\n}",
  'lw-liquid-glass-dialog': "import LwLiquidGlassDialogShowcase from \"@/components/ui/LwLiquidGlassDialogShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassDialogShowcase />;\n}",
  'lw-liquid-glass-input': "import LwLiquidGlassInputShowcase from \"@/components/ui/LwLiquidGlassInputShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassInputShowcase />;\n}",
  'lw-liquid-glass-input-otp': "import LwLiquidGlassInputOtpShowcase from \"@/components/ui/LwLiquidGlassInputOtpShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassInputOtpShowcase />;\n}",
  'lw-liquid-glass-menu': "import LwLiquidGlassMenuShowcase from \"@/components/ui/LwLiquidGlassMenuShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassMenuShowcase />;\n}",
  'lw-liquid-glass-navbar': "import LwLiquidGlassNavbarShowcase from \"@/components/ui/LwLiquidGlassNavbarShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassNavbarShowcase />;\n}",
  'lw-liquid-glass-panel': "import LwLiquidGlassPanelShowcase from \"@/components/ui/LwLiquidGlassPanelShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassPanelShowcase />;\n}",
  'lw-liquid-glass-segmented-control': "import LwLiquidGlassSegmentedControlShowcase from \"@/components/ui/LwLiquidGlassSegmentedControlShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassSegmentedControlShowcase />;\n}",
  'lw-liquid-glass-select': "import LwLiquidGlassSelectShowcase from \"@/components/ui/LwLiquidGlassSelectShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassSelectShowcase />;\n}",
  'lw-liquid-glass-slider': "import LwLiquidGlassSliderShowcase from \"@/components/ui/LwLiquidGlassSliderShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassSliderShowcase />;\n}",
  'lw-liquid-glass-slider-panel': "import LwLiquidGlassSliderPanelShowcase from \"@/components/ui/LwLiquidGlassSliderPanelShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassSliderPanelShowcase />;\n}",
  'lw-liquid-glass-switch': "import LwLiquidGlassSwitchShowcase from \"@/components/ui/LwLiquidGlassSwitchShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassSwitchShowcase />;\n}",
  'lw-liquid-glass-tab-bar': "import LwLiquidGlassTabBarShowcase from \"@/components/ui/LwLiquidGlassTabBarShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassTabBarShowcase />;\n}",
  'lw-liquid-glass-weather-widget': "import LwLiquidGlassWeatherWidgetShowcase from \"@/components/ui/LwLiquidGlassWeatherWidgetShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidGlassWeatherWidgetShowcase />;\n}",
  'lw-liquid-surface': "import LwLiquidSurfaceShowcase from \"@/components/ui/LwLiquidSurfaceShowcase\";\n\nexport default function Demo() {\n  return <LwLiquidSurfaceShowcase />;\n}",
  'lw-looping-words': "import LwLoopingWordsShowcase from \"@/components/ui/LwLoopingWordsShowcase\";\n\nexport default function Demo() {\n  return <LwLoopingWordsShowcase />;\n}",
  'lw-magic-card': "import LwMagicCardShowcase from \"@/components/ui/LwMagicCardShowcase\";\n\nexport default function Demo() {\n  return <LwMagicCardShowcase />;\n}",
  'lw-magic-loader': "import LwMagicLoaderShowcase from \"@/components/ui/LwMagicLoaderShowcase\";\n\nexport default function Demo() {\n  return <LwMagicLoaderShowcase />;\n}",
  'lw-magnetic-button': "import LwMagneticButtonShowcase from \"@/components/ui/LwMagneticButtonShowcase\";\n\nexport default function Demo() {\n  return <LwMagneticButtonShowcase />;\n}",
  'lw-magnetic-cursor': "import LwMagneticCursorShowcase from \"@/components/ui/LwMagneticCursorShowcase\";\n\nexport default function Demo() {\n  return <LwMagneticCursorShowcase />;\n}",
  'lw-magnetic-field-background': "import LwMagneticFieldBackgroundShowcase from \"@/components/ui/LwMagneticFieldBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwMagneticFieldBackgroundShowcase />;\n}",
  'lw-magnifying-zoom': "import LwMagnifyingZoomShowcase from \"@/components/ui/LwMagnifyingZoomShowcase\";\n\nexport default function Demo() {\n  return <LwMagnifyingZoomShowcase />;\n}",
  'lw-marquee-menu': "import LwMarqueeMenuShowcase from \"@/components/ui/LwMarqueeMenuShowcase\";\n\nexport default function Demo() {\n  return <LwMarqueeMenuShowcase />;\n}",
  'lw-menubar': "import LwMenubarShowcase from \"@/components/ui/LwMenubarShowcase\";\n\nexport default function Demo() {\n  return <LwMenubarShowcase />;\n}",
  'lw-meteor-impact-border': "import LwMeteorImpactBorderShowcase from \"@/components/ui/LwMeteorImpactBorderShowcase\";\n\nexport default function Demo() {\n  return <LwMeteorImpactBorderShowcase />;\n}",
  'lw-meteor-impact-effect': "import LwMeteorImpactEffectShowcase from \"@/components/ui/LwMeteorImpactEffectShowcase\";\n\nexport default function Demo() {\n  return <LwMeteorImpactEffectShowcase />;\n}",
  'lw-meteors': "import LwMeteorsShowcase from \"@/components/ui/LwMeteorsShowcase\";\n\nexport default function Demo() {\n  return <LwMeteorsShowcase />;\n}",
  'lw-meteors-flow': "import LwMeteorsFlowShowcase from \"@/components/ui/LwMeteorsFlowShowcase\";\n\nexport default function Demo() {\n  return <LwMeteorsFlowShowcase />;\n}",
  'lw-morph-carousel': "import LwMorphCarouselShowcase from \"@/components/ui/LwMorphCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwMorphCarouselShowcase />;\n}",
  'lw-morphing-navigation': "import LwMorphingNavigationShowcase from \"@/components/ui/LwMorphingNavigationShowcase\";\n\nexport default function Demo() {\n  return <LwMorphingNavigationShowcase />;\n}",
  'lw-morphing-switch': "import LwMorphingSwitchShowcase from \"@/components/ui/LwMorphingSwitchShowcase\";\n\nexport default function Demo() {\n  return <LwMorphingSwitchShowcase />;\n}",
  'lw-nav-effect': "import LwNavEffectShowcase from \"@/components/ui/LwNavEffectShowcase\";\n\nexport default function Demo() {\n  return <LwNavEffectShowcase />;\n}",
  'lw-navigation-menu': "import LwNavigationMenuShowcase from \"@/components/ui/LwNavigationMenuShowcase\";\n\nexport default function Demo() {\n  return <LwNavigationMenuShowcase />;\n}",
  'lw-nebula-flow': "import LwNebulaFlowShowcase from \"@/components/ui/LwNebulaFlowShowcase\";\n\nexport default function Demo() {\n  return <LwNebulaFlowShowcase />;\n}",
  'lw-neural-link-background': "import LwNeuralLinkBackgroundShowcase from \"@/components/ui/LwNeuralLinkBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwNeuralLinkBackgroundShowcase />;\n}",
  'lw-noise-cloud-background': "import LwNoiseCloudBackgroundShowcase from \"@/components/ui/LwNoiseCloudBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwNoiseCloudBackgroundShowcase />;\n}",
  'lw-orbit-card': "import LwOrbitCardShowcase from \"@/components/ui/LwOrbitCardShowcase\";\n\nexport default function Demo() {\n  return <LwOrbitCardShowcase />;\n}",
  'lw-orbit-trails-background': "import LwOrbitTrailsBackgroundShowcase from \"@/components/ui/LwOrbitTrailsBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwOrbitTrailsBackgroundShowcase />;\n}",
  'lw-otp-input': "import LwOtpInputShowcase from \"@/components/ui/LwOtpInputShowcase\";\n\nexport default function Demo() {\n  return <LwOtpInputShowcase />;\n}",
  'lw-pagination': "import LwPaginationShowcase from \"@/components/ui/LwPaginationShowcase\";\n\nexport default function Demo() {\n  return <LwPaginationShowcase />;\n}",
  'lw-parallax-scroll': "import LwParallaxScrollShowcase from \"@/components/ui/LwParallaxScrollShowcase\";\n\nexport default function Demo() {\n  return <LwParallaxScrollShowcase />;\n}",
  'lw-particle-orbit-effect': "import LwParticleOrbitEffectShowcase from \"@/components/ui/LwParticleOrbitEffectShowcase\";\n\nexport default function Demo() {\n  return <LwParticleOrbitEffectShowcase />;\n}",
  'lw-particles-background': "import LwParticlesBackgroundShowcase from \"@/components/ui/LwParticlesBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwParticlesBackgroundShowcase />;\n}",
  'lw-particles-cursor': "import LwParticlesCursorShowcase from \"@/components/ui/LwParticlesCursorShowcase\";\n\nexport default function Demo() {\n  return <LwParticlesCursorShowcase />;\n}",
  'lw-password-strength-indicator': "import LwPasswordStrengthIndicatorShowcase from \"@/components/ui/LwPasswordStrengthIndicatorShowcase\";\n\nexport default function Demo() {\n  return <LwPasswordStrengthIndicatorShowcase />;\n}",
  'lw-pixel-wake': "import LwPixelWakeShowcase from \"@/components/ui/LwPixelWakeShowcase\";\n\nexport default function Demo() {\n  return <LwPixelWakeShowcase />;\n}",
  'lw-planet-system': "import LwPlanetSystemShowcase from \"@/components/ui/LwPlanetSystemShowcase\";\n\nexport default function Demo() {\n  return <LwPlanetSystemShowcase />;\n}",
  'lw-plasma-globe': "import LwPlasmaGlobeShowcase from \"@/components/ui/LwPlasmaGlobeShowcase\";\n\nexport default function Demo() {\n  return <LwPlasmaGlobeShowcase />;\n}",
  'lw-popover': "import LwPopoverShowcase from \"@/components/ui/LwPopoverShowcase\";\n\nexport default function Demo() {\n  return <LwPopoverShowcase />;\n}",
  'lw-progress': "import LwProgressShowcase from \"@/components/ui/LwProgressShowcase\";\n\nexport default function Demo() {\n  return <LwProgressShowcase />;\n}",
  'lw-quantum-field': "import LwQuantumFieldShowcase from \"@/components/ui/LwQuantumFieldShowcase\";\n\nexport default function Demo() {\n  return <LwQuantumFieldShowcase />;\n}",
  'lw-radio-group': "import LwRadioGroupShowcase from \"@/components/ui/LwRadioGroupShowcase\";\n\nexport default function Demo() {\n  return <LwRadioGroupShowcase />;\n}",
  'lw-range-slider': "import LwRangeSliderShowcase from \"@/components/ui/LwRangeSliderShowcase\";\n\nexport default function Demo() {\n  return <LwRangeSliderShowcase />;\n}",
  'lw-rays-background': "import LwRaysBackgroundShowcase from \"@/components/ui/LwRaysBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwRaysBackgroundShowcase />;\n}",
  'lw-reaction-bar': "import LwReactionBarShowcase from \"@/components/ui/LwReactionBarShowcase\";\n\nexport default function Demo() {\n  return <LwReactionBarShowcase />;\n}",
  'lw-reactive-pixel-field': "import LwReactivePixelFieldShowcase from \"@/components/ui/LwReactivePixelFieldShowcase\";\n\nexport default function Demo() {\n  return <LwReactivePixelFieldShowcase />;\n}",
  'lw-reel-carousel': "import LwReelCarouselShowcase from \"@/components/ui/LwReelCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwReelCarouselShowcase />;\n}",
  'lw-reflect-background': "import LwReflectBackgroundShowcase from \"@/components/ui/LwReflectBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwReflectBackgroundShowcase />;\n}",
  'lw-resizable': "import LwResizableShowcase from \"@/components/ui/LwResizableShowcase\";\n\nexport default function Demo() {\n  return <LwResizableShowcase />;\n}",
  'lw-ripple-button': "import LwRippleButtonShowcase from \"@/components/ui/LwRippleButtonShowcase\";\n\nexport default function Demo() {\n  return <LwRippleButtonShowcase />;\n}",
  'lw-ripple-loader': "import LwRippleLoaderShowcase from \"@/components/ui/LwRippleLoaderShowcase\";\n\nexport default function Demo() {\n  return <LwRippleLoaderShowcase />;\n}",
  'lw-rolling-text3d': "import LwRollingText3dShowcase from \"@/components/ui/LwRollingText3dShowcase\";\n\nexport default function Demo() {\n  return <LwRollingText3dShowcase />;\n}",
  'lw-satin-flow': "import LwSatinFlowShowcase from \"@/components/ui/LwSatinFlowShowcase\";\n\nexport default function Demo() {\n  return <LwSatinFlowShowcase />;\n}",
  'lw-scroll-area': "import LwScrollAreaShowcase from \"@/components/ui/LwScrollAreaShowcase\";\n\nexport default function Demo() {\n  return <LwScrollAreaShowcase />;\n}",
  'lw-scroll-cards': "import LwScrollCardsShowcase from \"@/components/ui/LwScrollCardsShowcase\";\n\nexport default function Demo() {\n  return <LwScrollCardsShowcase />;\n}",
  'lw-scroll-carousel': "import LwScrollCarouselShowcase from \"@/components/ui/LwScrollCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwScrollCarouselShowcase />;\n}",
  'lw-scroll-list': "import LwScrollListShowcase from \"@/components/ui/LwScrollListShowcase\";\n\nexport default function Demo() {\n  return <LwScrollListShowcase />;\n}",
  'lw-scroll-para': "import LwScrollParaShowcase from \"@/components/ui/LwScrollParaShowcase\";\n\nexport default function Demo() {\n  return <LwScrollParaShowcase />;\n}",
  'lw-scroll-para3d': "import LwScrollPara3dShowcase from \"@/components/ui/LwScrollPara3dShowcase\";\n\nexport default function Demo() {\n  return <LwScrollPara3dShowcase />;\n}",
  'lw-scroll-reveal': "import LwScrollRevealShowcase from \"@/components/ui/LwScrollRevealShowcase\";\n\nexport default function Demo() {\n  return <LwScrollRevealShowcase />;\n}",
  'lw-scroll-ring-text': "import LwScrollRingTextShowcase from \"@/components/ui/LwScrollRingTextShowcase\";\n\nexport default function Demo() {\n  return <LwScrollRingTextShowcase />;\n}",
  'lw-scroll-rotate-gallery': "import LwScrollRotateGalleryShowcase from \"@/components/ui/LwScrollRotateGalleryShowcase\";\n\nexport default function Demo() {\n  return <LwScrollRotateGalleryShowcase />;\n}",
  'lw-scroll-snap-carousel-pin': "import LwScrollSnapCarouselPinShowcase from \"@/components/ui/LwScrollSnapCarouselPinShowcase\";\n\nexport default function Demo() {\n  return <LwScrollSnapCarouselPinShowcase />;\n}",
  'lw-scroll-stack': "import LwScrollStackShowcase from \"@/components/ui/LwScrollStackShowcase\";\n\nexport default function Demo() {\n  return <LwScrollStackShowcase />;\n}",
  'lw-scroll-star-effect': "import LwScrollStarEffectShowcase from \"@/components/ui/LwScrollStarEffectShowcase\";\n\nexport default function Demo() {\n  return <LwScrollStarEffectShowcase />;\n}",
  'lw-scroll-timeline': "import LwScrollTimelineShowcase from \"@/components/ui/LwScrollTimelineShowcase\";\n\nexport default function Demo() {\n  return <LwScrollTimelineShowcase />;\n}",
  'lw-scroll-trigger-carousel': "import LwScrollTriggerCarouselShowcase from \"@/components/ui/LwScrollTriggerCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwScrollTriggerCarouselShowcase />;\n}",
  'lw-scroll-velocity-container': "import LwScrollVelocityContainerShowcase from \"@/components/ui/LwScrollVelocityContainerShowcase\";\n\nexport default function Demo() {\n  return <LwScrollVelocityContainerShowcase />;\n}",
  'lw-scroll-video-player': "import LwScrollVideoPlayerShowcase from \"@/components/ui/LwScrollVideoPlayerShowcase\";\n\nexport default function Demo() {\n  return <LwScrollVideoPlayerShowcase />;\n}",
  'lw-seasonal-hover-cards': "import LwSeasonalHoverCardsShowcase from \"@/components/ui/LwSeasonalHoverCardsShowcase\";\n\nexport default function Demo() {\n  return <LwSeasonalHoverCardsShowcase />;\n}",
  'lw-select': "import LwSelectShowcase from \"@/components/ui/LwSelectShowcase\";\n\nexport default function Demo() {\n  return <LwSelectShowcase />;\n}",
  'lw-send-button': "import LwSendButtonShowcase from \"@/components/ui/LwSendButtonShowcase\";\n\nexport default function Demo() {\n  return <LwSendButtonShowcase />;\n}",
  'lw-separator': "import LwSeparatorShowcase from \"@/components/ui/LwSeparatorShowcase\";\n\nexport default function Demo() {\n  return <LwSeparatorShowcase />;\n}",
  'lw-shader-background': "import LwShaderBackgroundShowcase from \"@/components/ui/LwShaderBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwShaderBackgroundShowcase />;\n}",
  'lw-shader-card': "import LwShaderCardShowcase from \"@/components/ui/LwShaderCardShowcase\";\n\nexport default function Demo() {\n  return <LwShaderCardShowcase />;\n}",
  'lw-shader-card-2': "import LwShaderCard2Showcase from \"@/components/ui/LwShaderCard2Showcase\";\n\nexport default function Demo() {\n  return <LwShaderCard2Showcase />;\n}",
  'lw-sharingan-anime-eye': "import LwSharinganAnimeEyeShowcase from \"@/components/ui/LwSharinganAnimeEyeShowcase\";\n\nexport default function Demo() {\n  return <LwSharinganAnimeEyeShowcase />;\n}",
  'lw-sheet': "import LwSheetShowcase from \"@/components/ui/LwSheetShowcase\";\n\nexport default function Demo() {\n  return <LwSheetShowcase />;\n}",
  'lw-shimmer-accordion': "import LwShimmerAccordionShowcase from \"@/components/ui/LwShimmerAccordionShowcase\";\n\nexport default function Demo() {\n  return <LwShimmerAccordionShowcase />;\n}",
  'lw-shine-button': "import LwShineButtonShowcase from \"@/components/ui/LwShineButtonShowcase\";\n\nexport default function Demo() {\n  return <LwShineButtonShowcase />;\n}",
  'lw-shiny-text': "import LwShinyTextShowcase from \"@/components/ui/LwShinyTextShowcase\";\n\nexport default function Demo() {\n  return <LwShinyTextShowcase />;\n}",
  'lw-sidebar': "import LwSidebarShowcase from \"@/components/ui/LwSidebarShowcase\";\n\nexport default function Demo() {\n  return <LwSidebarShowcase />;\n}",
  'lw-signal-convergence': "import LwSignalConvergenceShowcase from \"@/components/ui/LwSignalConvergenceShowcase\";\n\nexport default function Demo() {\n  return <LwSignalConvergenceShowcase />;\n}",
  'lw-skeleton': "import LwSkeletonShowcase from \"@/components/ui/LwSkeletonShowcase\";\n\nexport default function Demo() {\n  return <LwSkeletonShowcase />;\n}",
  'lw-slice-cursor': "import LwSliceCursorShowcase from \"@/components/ui/LwSliceCursorShowcase\";\n\nexport default function Demo() {\n  return <LwSliceCursorShowcase />;\n}",
  'lw-slide-to-confirm': "import LwSlideToConfirmShowcase from \"@/components/ui/LwSlideToConfirmShowcase\";\n\nexport default function Demo() {\n  return <LwSlideToConfirmShowcase />;\n}",
  'lw-slider': "import LwSliderShowcase from \"@/components/ui/LwSliderShowcase\";\n\nexport default function Demo() {\n  return <LwSliderShowcase />;\n}",
  'lw-sliding-cards': "import LwSlidingCardsShowcase from \"@/components/ui/LwSlidingCardsShowcase\";\n\nexport default function Demo() {\n  return <LwSlidingCardsShowcase />;\n}",
  'lw-sliding-logo-marquee': "import LwSlidingLogoMarqueeShowcase from \"@/components/ui/LwSlidingLogoMarqueeShowcase\";\n\nexport default function Demo() {\n  return <LwSlidingLogoMarqueeShowcase />;\n}",
  'lw-smart-radio-group': "import LwSmartRadioGroupShowcase from \"@/components/ui/LwSmartRadioGroupShowcase\";\n\nexport default function Demo() {\n  return <LwSmartRadioGroupShowcase />;\n}",
  'lw-smoke-fire-background': "import LwSmokeFireBackgroundShowcase from \"@/components/ui/LwSmokeFireBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwSmokeFireBackgroundShowcase />;\n}",
  'lw-smokey-background': "import LwSmokeyBackgroundShowcase from \"@/components/ui/LwSmokeyBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwSmokeyBackgroundShowcase />;\n}",
  'lw-smokey-cursor': "import LwSmokeyCursorShowcase from \"@/components/ui/LwSmokeyCursorShowcase\";\n\nexport default function Demo() {\n  return <LwSmokeyCursorShowcase />;\n}",
  'lw-smokey-cursor-hero': "import LwSmokeyCursorHeroShowcase from \"@/components/ui/LwSmokeyCursorHeroShowcase\";\n\nexport default function Demo() {\n  return <LwSmokeyCursorHeroShowcase />;\n}",
  'lw-smooth-cursor': "import LwSmoothCursorShowcase from \"@/components/ui/LwSmoothCursorShowcase\";\n\nexport default function Demo() {\n  return <LwSmoothCursorShowcase />;\n}",
  'lw-sparkle-cursor': "import LwSparkleCursorShowcase from \"@/components/ui/LwSparkleCursorShowcase\";\n\nexport default function Demo() {\n  return <LwSparkleCursorShowcase />;\n}",
  'lw-sparkle-navbar': "import LwSparkleNavbarShowcase from \"@/components/ui/LwSparkleNavbarShowcase\";\n\nexport default function Demo() {\n  return <LwSparkleNavbarShowcase />;\n}",
  'lw-sparkle-particles': "import LwSparkleParticlesShowcase from \"@/components/ui/LwSparkleParticlesShowcase\";\n\nexport default function Demo() {\n  return <LwSparkleParticlesShowcase />;\n}",
  'lw-spatial-gallery': "import LwSpatialGalleryShowcase from \"@/components/ui/LwSpatialGalleryShowcase\";\n\nexport default function Demo() {\n  return <LwSpatialGalleryShowcase />;\n}",
  'lw-spectrum-loader': "import LwSpectrumLoaderShowcase from \"@/components/ui/LwSpectrumLoaderShowcase\";\n\nexport default function Demo() {\n  return <LwSpectrumLoaderShowcase />;\n}",
  'lw-split-image-grid': "import LwSplitImageGridShowcase from \"@/components/ui/LwSplitImageGridShowcase\";\n\nexport default function Demo() {\n  return <LwSplitImageGridShowcase />;\n}",
  'lw-stack-list': "import LwStackListShowcase from \"@/components/ui/LwStackListShowcase\";\n\nexport default function Demo() {\n  return <LwStackListShowcase />;\n}",
  'lw-stacking-cards': "import LwStackingCardsShowcase from \"@/components/ui/LwStackingCardsShowcase\";\n\nexport default function Demo() {\n  return <LwStackingCardsShowcase />;\n}",
  'lw-stadium-light-beams': "import LwStadiumLightBeamsShowcase from \"@/components/ui/LwStadiumLightBeamsShowcase\";\n\nexport default function Demo() {\n  return <LwStadiumLightBeamsShowcase />;\n}",
  'lw-star-glow-background': "import LwStarGlowBackgroundShowcase from \"@/components/ui/LwStarGlowBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwStarGlowBackgroundShowcase />;\n}",
  'lw-stardust-button': "import LwStardustButtonShowcase from \"@/components/ui/LwStardustButtonShowcase\";\n\nexport default function Demo() {\n  return <LwStardustButtonShowcase />;\n}",
  'lw-stellar-vortex-background': "import LwStellarVortexBackgroundShowcase from \"@/components/ui/LwStellarVortexBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwStellarVortexBackgroundShowcase />;\n}",
  'lw-stepper': "import LwStepperShowcase from \"@/components/ui/LwStepperShowcase\";\n\nexport default function Demo() {\n  return <LwStepperShowcase />;\n}",
  'lw-sticky-scroll-layout': "import LwStickyScrollLayoutShowcase from \"@/components/ui/LwStickyScrollLayoutShowcase\";\n\nexport default function Demo() {\n  return <LwStickyScrollLayoutShowcase />;\n}",
  'lw-stripes-background': "import LwStripesBackgroundShowcase from \"@/components/ui/LwStripesBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwStripesBackgroundShowcase />;\n}",
  'lw-stylish-carousel': "import LwStylishCarouselShowcase from \"@/components/ui/LwStylishCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwStylishCarouselShowcase />;\n}",
  'lw-switch': "import LwSwitchShowcase from \"@/components/ui/LwSwitchShowcase\";\n\nexport default function Demo() {\n  return <LwSwitchShowcase />;\n}",
  'lw-table': "import LwTableShowcase from \"@/components/ui/LwTableShowcase\";\n\nexport default function Demo() {\n  return <LwTableShowcase />;\n}",
  'lw-tabs': "import LwTabsShowcase from \"@/components/ui/LwTabsShowcase\";\n\nexport default function Demo() {\n  return <LwTabsShowcase />;\n}",
  'lw-tag-input': "import LwTagInputShowcase from \"@/components/ui/LwTagInputShowcase\";\n\nexport default function Demo() {\n  return <LwTagInputShowcase />;\n}",
  'lw-team-carousel': "import LwTeamCarouselShowcase from \"@/components/ui/LwTeamCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwTeamCarouselShowcase />;\n}",
  'lw-tech-stack-convergence': "import LwTechStackConvergenceShowcase from \"@/components/ui/LwTechStackConvergenceShowcase\";\n\nexport default function Demo() {\n  return <LwTechStackConvergenceShowcase />;\n}",
  'lw-terminal-card': "import LwTerminalCardShowcase from \"@/components/ui/LwTerminalCardShowcase\";\n\nexport default function Demo() {\n  return <LwTerminalCardShowcase />;\n}",
  'lw-text-generate-effect': "import LwTextGenerateEffectShowcase from \"@/components/ui/LwTextGenerateEffectShowcase\";\n\nexport default function Demo() {\n  return <LwTextGenerateEffectShowcase />;\n}",
  'lw-text-morph': "import LwTextMorphShowcase from \"@/components/ui/LwTextMorphShowcase\";\n\nexport default function Demo() {\n  return <LwTextMorphShowcase />;\n}",
  'lw-text-particle-animation': "import LwTextParticleAnimationShowcase from \"@/components/ui/LwTextParticleAnimationShowcase\";\n\nexport default function Demo() {\n  return <LwTextParticleAnimationShowcase />;\n}",
  'lw-text-reveal-card': "import LwTextRevealCardShowcase from \"@/components/ui/LwTextRevealCardShowcase\";\n\nexport default function Demo() {\n  return <LwTextRevealCardShowcase />;\n}",
  'lw-text-scroll-marquee': "import LwTextScrollMarqueeShowcase from \"@/components/ui/LwTextScrollMarqueeShowcase\";\n\nexport default function Demo() {\n  return <LwTextScrollMarqueeShowcase />;\n}",
  'lw-text-trail-cursor': "import LwTextTrailCursorShowcase from \"@/components/ui/LwTextTrailCursorShowcase\";\n\nexport default function Demo() {\n  return <LwTextTrailCursorShowcase />;\n}",
  'lw-textarea': "import LwTextareaShowcase from \"@/components/ui/LwTextareaShowcase\";\n\nexport default function Demo() {\n  return <LwTextareaShowcase />;\n}",
  'lw-three-d-image-carousel': "import LwThreeDImageCarouselShowcase from \"@/components/ui/LwThreeDImageCarouselShowcase\";\n\nexport default function Demo() {\n  return <LwThreeDImageCarouselShowcase />;\n}",
  'lw-timeline-layout': "import LwTimelineLayoutShowcase from \"@/components/ui/LwTimelineLayoutShowcase\";\n\nexport default function Demo() {\n  return <LwTimelineLayoutShowcase />;\n}",
  'lw-tinted-frame-card': "import LwTintedFrameCardShowcase from \"@/components/ui/LwTintedFrameCardShowcase\";\n\nexport default function Demo() {\n  return <LwTintedFrameCardShowcase />;\n}",
  'lw-toast': "import LwToastShowcase from \"@/components/ui/LwToastShowcase\";\n\nexport default function Demo() {\n  return <LwToastShowcase />;\n}",
  'lw-toaster': "import LwToasterShowcase from \"@/components/ui/LwToasterShowcase\";\n\nexport default function Demo() {\n  return <LwToasterShowcase />;\n}",
  'lw-toggle': "import LwToggleShowcase from \"@/components/ui/LwToggleShowcase\";\n\nexport default function Demo() {\n  return <LwToggleShowcase />;\n}",
  'lw-toggle-group': "import LwToggleGroupShowcase from \"@/components/ui/LwToggleGroupShowcase\";\n\nexport default function Demo() {\n  return <LwToggleGroupShowcase />;\n}",
  'lw-toggle-theme': "import LwToggleThemeShowcase from \"@/components/ui/LwToggleThemeShowcase\";\n\nexport default function Demo() {\n  return <LwToggleThemeShowcase />;\n}",
  'lw-tooltip': "import LwTooltipShowcase from \"@/components/ui/LwTooltipShowcase\";\n\nexport default function Demo() {\n  return <LwTooltipShowcase />;\n}",
  'lw-top-loader': "import LwTopLoaderShowcase from \"@/components/ui/LwTopLoaderShowcase\";\n\nexport default function Demo() {\n  return <LwTopLoaderShowcase />;\n}",
  'lw-top-snow-background': "import LwTopSnowBackgroundShowcase from \"@/components/ui/LwTopSnowBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwTopSnowBackgroundShowcase />;\n}",
  'lw-top-sticky-bar': "import LwTopStickyBarShowcase from \"@/components/ui/LwTopStickyBarShowcase\";\n\nexport default function Demo() {\n  return <LwTopStickyBarShowcase />;\n}",
  'lw-trial-button': "import LwTrialButtonShowcase from \"@/components/ui/LwTrialButtonShowcase\";\n\nexport default function Demo() {\n  return <LwTrialButtonShowcase />;\n}",
  'lw-trusted-users': "import LwTrustedUsersShowcase from \"@/components/ui/LwTrustedUsersShowcase\";\n\nexport default function Demo() {\n  return <LwTrustedUsersShowcase />;\n}",
  'lw-tubelight-navbar': "import LwTubelightNavbarShowcase from \"@/components/ui/LwTubelightNavbarShowcase\";\n\nexport default function Demo() {\n  return <LwTubelightNavbarShowcase />;\n}",
  'lw-typewriter-input': "import LwTypewriterInputShowcase from \"@/components/ui/LwTypewriterInputShowcase\";\n\nexport default function Demo() {\n  return <LwTypewriterInputShowcase />;\n}",
  'lw-typing-text': "import LwTypingTextShowcase from \"@/components/ui/LwTypingTextShowcase\";\n\nexport default function Demo() {\n  return <LwTypingTextShowcase />;\n}",
  'lw-users-circle': "import LwUsersCircleShowcase from \"@/components/ui/LwUsersCircleShowcase\";\n\nexport default function Demo() {\n  return <LwUsersCircleShowcase />;\n}",
  'lw-vector-flow': "import LwVectorFlowShowcase from \"@/components/ui/LwVectorFlowShowcase\";\n\nexport default function Demo() {\n  return <LwVectorFlowShowcase />;\n}",
  'lw-video-modal': "import LwVideoModalShowcase from \"@/components/ui/LwVideoModalShowcase\";\n\nexport default function Demo() {\n  return <LwVideoModalShowcase />;\n}",
  'lw-video-text': "import LwVideoTextShowcase from \"@/components/ui/LwVideoTextShowcase\";\n\nexport default function Demo() {\n  return <LwVideoTextShowcase />;\n}",
  'lw-volt-rating': "import LwVoltRatingShowcase from \"@/components/ui/LwVoltRatingShowcase\";\n\nexport default function Demo() {\n  return <LwVoltRatingShowcase />;\n}",
  'lw-wave-background': "import LwWaveBackgroundShowcase from \"@/components/ui/LwWaveBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwWaveBackgroundShowcase />;\n}",
  'lw-wave-marquee': "import LwWaveMarqueeShowcase from \"@/components/ui/LwWaveMarqueeShowcase\";\n\nexport default function Demo() {\n  return <LwWaveMarqueeShowcase />;\n}",
  'lw-wavy-ripple-background': "import LwWavyRippleBackgroundShowcase from \"@/components/ui/LwWavyRippleBackgroundShowcase\";\n\nexport default function Demo() {\n  return <LwWavyRippleBackgroundShowcase />;\n}",
  'lw-wheel-gallery': "import LwWheelGalleryShowcase from \"@/components/ui/LwWheelGalleryShowcase\";\n\nexport default function Demo() {\n  return <LwWheelGalleryShowcase />;\n}",
  'lw-wind-fire': "import LwWindFireShowcase from \"@/components/ui/LwWindFireShowcase\";\n\nexport default function Demo() {\n  return <LwWindFireShowcase />;\n}",
  'lw-wisp-logo-morph': "import LwWispLogoMorphShowcase from \"@/components/ui/LwWispLogoMorphShowcase\";\n\nexport default function Demo() {\n  return <LwWispLogoMorphShowcase />;\n}",
  'lw-wisp-mascot': "import LwWispMascotShowcase from \"@/components/ui/LwWispMascotShowcase\";\n\nexport default function Demo() {\n  return <LwWispMascotShowcase />;\n}",
  'lw-wobble-card': "import LwWobbleCardShowcase from \"@/components/ui/LwWobbleCardShowcase\";\n\nexport default function Demo() {\n  return <LwWobbleCardShowcase />;\n}",
  'lw-woofy-hover-image': "import LwWoofyHoverImageShowcase from \"@/components/ui/LwWoofyHoverImageShowcase\";\n\nexport default function Demo() {\n  return <LwWoofyHoverImageShowcase />;\n}",
  'lw-world-map': "import LwWorldMapShowcase from \"@/components/ui/LwWorldMapShowcase\";\n\nexport default function Demo() {\n  return <LwWorldMapShowcase />;\n}",

  'proximity-pressure-text': `import ProximityPressureText from "@/components/ui/ProximityPressureText";

export default function Demo() {
  return <ProximityPressureText />;
}`,
  'true-focus-headline': `import TrueFocusHeadline from "@/components/ui/TrueFocusHeadline";

export default function Demo() {
  return <TrueFocusHeadline />;
}`,
  'curved-marquee-text': `import CurvedMarqueeText from "@/components/ui/CurvedMarqueeText";

export default function Demo() {
  return <CurvedMarqueeText />;
}`,
  'letter-glitch-matrix': `import LetterGlitchMatrix from "@/components/ui/LetterGlitchMatrix";

export default function Demo() {
  return <LetterGlitchMatrix />;
}`,
  'fuzzy-scan-text': `import FuzzyScanText from "@/components/ui/FuzzyScanText";

export default function Demo() {
  return <FuzzyScanText />;
}`,
  'decrypted-reveal-line': `import DecryptedRevealLine from "@/components/ui/DecryptedRevealLine";

export default function Demo() {
  return <DecryptedRevealLine />;
}`,
  'depth-scroll-text': `import DepthScrollText from "@/components/ui/DepthScrollText";

export default function Demo() {
  return <DepthScrollText />;
}`,
  'ascii-field-heading': `import AsciiFieldHeading from "@/components/ui/AsciiFieldHeading";

export default function Demo() {
  return <AsciiFieldHeading />;
}`,
  'click-spark-stage': `import ClickSparkStage from "@/components/ui/ClickSparkStage";

export default function Demo() {
  return <ClickSparkStage />;
}`,
  'electric-border-button': `import ElectricBorderButton from "@/components/ui/ElectricBorderButton";

export default function Demo() {
  return <ElectricBorderButton />;
}`,
  'star-orbit-button': `import StarOrbitButton from "@/components/ui/StarOrbitButton";

export default function Demo() {
  return <StarOrbitButton />;
}`,
  'stateful-action-button': `import StatefulActionButton from "@/components/ui/StatefulActionButton";

export default function Demo() {
  return <StatefulActionButton />;
}`,
  'split-action-button': `import SplitActionButton from "@/components/ui/SplitActionButton";

export default function Demo() {
  return <SplitActionButton />;
}`,
  'shortcut-recorder-pill': `import ShortcutRecorderPill from "@/components/ui/ShortcutRecorderPill";

export default function Demo() {
  return <ShortcutRecorderPill />;
}`,
  'biometric-hold-unlock': `import BiometricHoldUnlock from "@/components/ui/BiometricHoldUnlock";

export default function Demo() {
  return <BiometricHoldUnlock />;
}`,
  'gooey-mode-switch': `import GooeyModeSwitch from "@/components/ui/GooeyModeSwitch";

export default function Demo() {
  return <GooeyModeSwitch />;
}`,
  'flowing-hover-menu': `import FlowingHoverMenu from "@/components/ui/FlowingHoverMenu";

export default function Demo() {
  return <FlowingHoverMenu />;
}`,
  'bubble-cluster-menu': `import BubbleClusterMenu from "@/components/ui/BubbleClusterMenu";

export default function Demo() {
  return <BubbleClusterMenu />;
}`,
  'staggered-drawer-nav': `import StaggeredDrawerNav from "@/components/ui/StaggeredDrawerNav";

export default function Demo() {
  return <StaggeredDrawerNav />;
}`,
  'card-deck-navbar': `import CardDeckNavbar from "@/components/ui/CardDeckNavbar";

export default function Demo() {
  return <CardDeckNavbar />;
}`,
  'direction-aware-tabs': `import DirectionAwareTabs from "@/components/ui/DirectionAwareTabs";

export default function Demo() {
  return <DirectionAwareTabs />;
}`,
  'smart-search-bar': `import SmartSearchBar from "@/components/ui/SmartSearchBar";

export default function Demo() {
  return <SmartSearchBar />;
}`,
  'breadcrumb-collapse': `import BreadcrumbCollapse from "@/components/ui/BreadcrumbCollapse";

export default function Demo() {
  return <BreadcrumbCollapse />;
}`,
  'radial-action-menu': `import RadialActionMenu from "@/components/ui/RadialActionMenu";

export default function Demo() {
  return <RadialActionMenu />;
}`,
  'tilted-depth-card': `import TiltedDepthCard from "@/components/ui/TiltedDepthCard";

export default function Demo() {
  return <TiltedDepthCard />;
}`,
  'direction-hover-card': `import DirectionHoverCard from "@/components/ui/DirectionHoverCard";

export default function Demo() {
  return <DirectionHoverCard />;
}`,
  'reflective-sheen-card': `import ReflectiveSheenCard from "@/components/ui/ReflectiveSheenCard";

export default function Demo() {
  return <ReflectiveSheenCard />;
}`,
  'comet-trail-card': `import CometTrailCard from "@/components/ui/CometTrailCard";

export default function Demo() {
  return <CometTrailCard />;
}`,
  'interactive-folder': `import InteractiveFolder from "@/components/ui/InteractiveFolder";

export default function Demo() {
  return <InteractiveFolder />;
}`,
  'pixel-curtain-card': `import PixelCurtainCard from "@/components/ui/PixelCurtainCard";

export default function Demo() {
  return <PixelCurtainCard />;
}`,
  'expandable-gallery-card': `import ExpandableGalleryCard from "@/components/ui/ExpandableGalleryCard";

export default function Demo() {
  return <ExpandableGalleryCard />;
}`,
  'interactive-lens-card': `import InteractiveLensCard from "@/components/ui/InteractiveLensCard";

export default function Demo() {
  return <InteractiveLensCard />;
}`,
  'circular-deck-carousel': `import CircularDeckCarousel from "@/components/ui/CircularDeckCarousel";

export default function Demo() {
  return <CircularDeckCarousel />;
}`,
  'magnetic-lines-field': `import MagneticLinesField from "@/components/ui/MagneticLinesField";

export default function Demo() {
  return <MagneticLinesField />;
}`,
  'ripple-grid-canvas': `import RippleGridCanvas from "@/components/ui/RippleGridCanvas";

export default function Demo() {
  return <RippleGridCanvas />;
}`,
  'interactive-boxes-grid': `import InteractiveBoxesGrid from "@/components/ui/InteractiveBoxesGrid";

export default function Demo() {
  return <InteractiveBoxesGrid />;
}`,
  'lamp-spotlight-stage': `import LampSpotlightStage from "@/components/ui/LampSpotlightStage";

export default function Demo() {
  return <LampSpotlightStage />;
}`,
  'moving-dot-field': `import MovingDotField from "@/components/ui/MovingDotField";

export default function Demo() {
  return <MovingDotField />;
}`,
  'snap-bottom-sheet': `import SnapBottomSheet from "@/components/ui/SnapBottomSheet";

export default function Demo() {
  return <SnapBottomSheet />;
}`,
  'swipe-action-row': `import SwipeActionRow from "@/components/ui/SwipeActionRow";

export default function Demo() {
  return <SwipeActionRow />;
}`,
  'pull-to-refresh-list': `import PullToRefreshList from "@/components/ui/PullToRefreshList";

export default function Demo() {
  return <PullToRefreshList />;
}`,
  'diff-patch-viewer': `import DiffPatchViewer from "@/components/ui/DiffPatchViewer";

export default function Demo() {
  return <DiffPatchViewer />;
}`,
  'resizable-split-pane': `import ResizableSplitPane from "@/components/ui/ResizableSplitPane";

export default function Demo() {
  return <ResizableSplitPane />;
}`,
  'notification-inbox': `import NotificationInbox from "@/components/ui/NotificationInbox";

export default function Demo() {
  return <NotificationInbox />;
}`,
  'changelog-timeline': `import ChangelogTimeline from "@/components/ui/ChangelogTimeline";

export default function Demo() {
  return <ChangelogTimeline />;
}`,
  'inline-editable-title': `import InlineEditableTitle from "@/components/ui/InlineEditableTitle";

export default function Demo() {
  return <InlineEditableTitle />;
}`,
  'tree-select-view': `import TreeSelectView from "@/components/ui/TreeSelectView";

export default function Demo() {
  return <TreeSelectView />;
}`,
  'presence-avatar-stack': `import PresenceAvatarStack from "@/components/ui/PresenceAvatarStack";

export default function Demo() {
  return <PresenceAvatarStack />;
}`,
  'voice-recorder-pill': `import VoiceRecorderPill from "@/components/ui/VoiceRecorderPill";

export default function Demo() {
  return <VoiceRecorderPill />;
}`,
  'sparkline-metric-tile': `import SparklineMetricTile from "@/components/ui/SparklineMetricTile";

export default function Demo() {
  return <SparklineMetricTile />;
}`,

  'agent-memory-chip-bar': `import AgentMemoryChipBar from "@/components/ui/AgentMemoryChipBar";

export default function Demo() {
  return <AgentMemoryChipBar />;
}`,
  'reasoning-trace-step': `import ReasoningTraceStep from "@/components/ui/ReasoningTraceStep";

export default function Demo() {
  return <ReasoningTraceStep />;
}`,
  'branch-thread-switch': `import BranchThreadSwitch from "@/components/ui/BranchThreadSwitch";

export default function Demo() {
  return <BranchThreadSwitch />;
}`,
  'streaming-json-panel': `import StreamingJsonPanel from "@/components/ui/StreamingJsonPanel";

export default function Demo() {
  return <StreamingJsonPanel />;
}`,
  'curved-pill-input': `import CurvedPillInput from "@/components/ui/CurvedPillInput";

export default function Demo() {
  return <CurvedPillInput />;
}`,
  'natural-language-filter': `import NaturalLanguageFilter from "@/components/ui/NaturalLanguageFilter";

export default function Demo() {
  return <NaturalLanguageFilter />;
}`,
  'token-chip-input': `import TokenChipInput from "@/components/ui/TokenChipInput";

export default function Demo() {
  return <TokenChipInput />;
}`,
  'secret-strength-meter': `import SecretStrengthMeter from "@/components/ui/SecretStrengthMeter";

export default function Demo() {
  return <SecretStrengthMeter />;
}`,
  'specular-metal-button': `import SpecularMetalButton from "@/components/ui/SpecularMetalButton";

export default function Demo() {
  return <SpecularMetalButton />;
}`,
  'chrome-pill-cta': `import ChromePillCta from "@/components/ui/ChromePillCta";

export default function Demo() {
  return <ChromePillCta />;
}`,
  'slide-confirm-rail': `import SlideConfirmRail from "@/components/ui/SlideConfirmRail";

export default function Demo() {
  return <SlideConfirmRail />;
}`,
  'dual-confirm-button': `import DualConfirmButton from "@/components/ui/DualConfirmButton";

export default function Demo() {
  return <DualConfirmButton />;
}`,
  'lanyard-badge-card': `import LanyardBadgeCard from "@/components/ui/LanyardBadgeCard";

export default function Demo() {
  return <LanyardBadgeCard />;
}`,
  'accordion-strip-gallery': `import AccordionStripGallery from "@/components/ui/AccordionStripGallery";

export default function Demo() {
  return <AccordionStripGallery />;
}`,
  'depth-focus-carousel': `import DepthFocusCarousel from "@/components/ui/DepthFocusCarousel";

export default function Demo() {
  return <DepthFocusCarousel />;
}`,
  'drift-wall-mosaic': `import DriftWallMosaic from "@/components/ui/DriftWallMosaic";

export default function Demo() {
  return <DriftWallMosaic />;
}`,
  'magic-bento-spotlight': `import MagicBentoSpotlight from "@/components/ui/MagicBentoSpotlight";

export default function Demo() {
  return <MagicBentoSpotlight />;
}`,
  'feature-compare-matrix': `import FeatureCompareMatrix from "@/components/ui/FeatureCompareMatrix";

export default function Demo() {
  return <FeatureCompareMatrix />;
}`,
  'pricing-tier-slider': `import PricingTierSlider from "@/components/ui/PricingTierSlider";

export default function Demo() {
  return <PricingTierSlider />;
}`,
  'editorial-faq-accordion': `import EditorialFaqAccordion from "@/components/ui/EditorialFaqAccordion";

export default function Demo() {
  return <EditorialFaqAccordion />;
}`,
  'line-indicator-sidebar': `import LineIndicatorSidebar from "@/components/ui/LineIndicatorSidebar";

export default function Demo() {
  return <LineIndicatorSidebar />;
}`,
  'infinite-orbit-menu': `import InfiniteOrbitMenu from "@/components/ui/InfiniteOrbitMenu";

export default function Demo() {
  return <InfiniteOrbitMenu />;
}`,
  'collapsible-rail-nav': `import CollapsibleRailNav from "@/components/ui/CollapsibleRailNav";

export default function Demo() {
  return <CollapsibleRailNav />;
}`,
  'context-dock-strip': `import ContextDockStrip from "@/components/ui/ContextDockStrip";

export default function Demo() {
  return <ContextDockStrip />;
}`,
  'faceted-filter-bar': `import FacetedFilterBar from "@/components/ui/FacetedFilterBar";

export default function Demo() {
  return <FacetedFilterBar />;
}`,
  'kpi-delta-card': `import KpiDeltaCard from "@/components/ui/KpiDeltaCard";

export default function Demo() {
  return <KpiDeltaCard />;
}`,
  'sparkline-bar-hybrid': `import SparklineBarHybrid from "@/components/ui/SparklineBarHybrid";

export default function Demo() {
  return <SparklineBarHybrid />;
}`,
  'pivot-segment-bar': `import PivotSegmentBar from "@/components/ui/PivotSegmentBar";

export default function Demo() {
  return <PivotSegmentBar />;
}`,
  'mcp-tool-card': `import McpToolCard from "@/components/ui/McpToolCard";

export default function Demo() {
  return <McpToolCard />;
}`,
  'interactive-schema-tree': `import InteractiveSchemaTree from "@/components/ui/InteractiveSchemaTree";

export default function Demo() {
  return <InteractiveSchemaTree />;
}`,
  'prompt-diff-compare': `import PromptDiffCompare from "@/components/ui/PromptDiffCompare";

export default function Demo() {
  return <PromptDiffCompare />;
}`,
  'terminal-stream-panel': `import TerminalStreamPanel from "@/components/ui/TerminalStreamPanel";

export default function Demo() {
  return <TerminalStreamPanel />;
}`,
  'editorial-quote-rail': `import EditorialQuoteRail from "@/components/ui/EditorialQuoteRail";

export default function Demo() {
  return <EditorialQuoteRail />;
}`,
  'activity-pulse-feed': `import ActivityPulseFeed from "@/components/ui/ActivityPulseFeed";

export default function Demo() {
  return <ActivityPulseFeed />;
}`,
  'release-notes-card': `import ReleaseNotesCard from "@/components/ui/ReleaseNotesCard";

export default function Demo() {
  return <ReleaseNotesCard />;
}`,
  'stat-ticker-strip': `import StatTickerStrip from "@/components/ui/StatTickerStrip";

export default function Demo() {
  return <StatTickerStrip />;
}`,
  'fluid-counter-vessel': `import FluidCounterVessel from "@/components/ui/FluidCounterVessel";

export default function Demo() {
  return <FluidCounterVessel />;
}`,
  'empty-state-guide': `import EmptyStateGuide from "@/components/ui/EmptyStateGuide";

export default function Demo() {
  return <EmptyStateGuide />;
}`,
  'undo-toast-stack': `import UndoToastStack from "@/components/ui/UndoToastStack";

export default function Demo() {
  return <UndoToastStack />;
}`,
  'pulse-progress-ring': `import PulseProgressRing from "@/components/ui/PulseProgressRing";

export default function Demo() {
  return <PulseProgressRing />;
}`,
  'ac-3d-pin': `<Ac3dPin title="flawik.dev/cats/mochi">...</Ac3dPin>`,
  'ac-gemini-effect': `<AcGeminiEffect progress={0.72} />`,
  'ac-macbook-scroll': `<AcMacbookScroll progress={0.85} />`,
  'ac-background-beams': `<AcBackgroundBeams>...</AcBackgroundBeams>`,
  'ac-beams-collision': `<AcBeamsCollision>...</AcBeamsCollision>`,
  'ac-background-boxes': `<AcBackgroundBoxes>...</AcBackgroundBoxes>`,
  'ac-background-gradient': `<AcBackgroundGradient>...</AcBackgroundGradient>`,
  'ac-wavy-background': `<AcWavyBackground speed="slow">...</AcWavyBackground>`,
  'ac-card-hover-effect': `<AcCardHoverEffect items={items} />`,
  'ac-glowing-stars': `<AcGlowingStars title="Cat Constellation" />`,
  'ac-infinite-moving': `<AcInfiniteMoving items={quotes} direction="left" />`,
  'ac-hero-highlight': `<AcHeroHighlight><AcHighlight>phrase</AcHighlight></AcHeroHighlight>`,
  'ac-floating-dock': `<AcFloatingDock items={dockItems} />`,
  'ac-floating-navbar': `<AcFloatingNavbar navItems={items} scrollContainerRef={ref} />`,
  'ac-navbar-menu': `<AcNavbarMenu items={menuItems} />`,
  'ac-moving-border': `<AcMovingBorder onClick={handleClick}>Summon Biscuit</AcMovingBorder>`,
  'ac-vanish-input': `<AcVanishInput onSubmit={(q) => console.log(q)} />`,
  'ac-tracing-beam': `<AcTracingBeam scrollContainerRef={ref}>...</AcTracingBeam>`,
  'ac-cloud-shader': `<AcCloudShader speed={1}>...</AcCloudShader>`,
  'ac-ribbon-shader': `<AcRibbonShader speed={1}>...</AcRibbonShader>`,
  'fancy-animated-gradient-with-svg': `<FancyAnimatedGradientWithSvg blur="medium" speed={6} />`,
  'fancy-pixel-trail': `<FancyPixelTrail pixelSize={24} fadeDuration={550} />`,
  'fancy-circling-elements': `<FancyCirclingElements radius={82} duration={12}>{items}</FancyCirclingElements>`,
  'fancy-css-box': `<FancyCssBox width={140} height={140} depth={140} faces={faces} />`,
  'fancy-drag-elements': `<FancyDragElements>{cards}</FancyDragElements>`,
  'fancy-element-along-svg-path': `<FancyElementAlongSvgPath path={d} showPath><FancyElementAlongSvgPathItem>...</FancyElementAlongSvgPathItem></FancyElementAlongSvgPath>`,
  'fancy-float': `<FancyFloat speed={0.7}>{children}</FancyFloat>`,
  'fancy-marquee-along-svg-path': `<FancyMarqueeAlongSvgPath path={d} baseVelocity={10}>{items}</FancyMarqueeAlongSvgPath>`,
  'fancy-media-between-text': `<FancyMediaBetweenText firstText="Quiet" secondText="Library" mediaUrl="/images/cats/moon-cat.jpg" mediaType="image" />`,
  'fancy-screensaver': `<FancyScreensaver containerRef={ref} speed={2.2}>{badge}</FancyScreensaver>`,
  'fancy-simple-carousel': `<FancySimpleCarousel direction="left" baseVelocity={8}>{cards}</FancySimpleCarousel>`,
  'fancy-simple-marquee': `<FancySimpleMarquee direction="left" baseVelocity={7}>{pills}</FancySimpleMarquee>`,
  'fancy-box-carousel': `<FancyBoxCarousel items={items} width={220} height={220} />`,
  'fancy-gooey-svg-filter': `<FancyGooeySvgFilter id="goo" strength={10} />`,
  'fancy-pixelate-svg-filter': `<FancyPixelateSvgFilter id="pix" size={12} />`,
  'fancy-image-trail': `<FancyImageTrail threshold={70}>{items}</FancyImageTrail>`,
  'fancy-parallax-floating': `<FancyParallaxFloating sensitivity={1.2}><FancyParallaxFloatingElement depth={1.8}>...</FancyParallaxFloatingElement></FancyParallaxFloating>`,
  'fancy-cursor-attractor-and-gravity': `<FancyCursorAttractorAndGravity>{bodies}</FancyCursorAttractorAndGravity>`,
  'fancy-elastic-line': `<FancyElasticLine strokeWidth={2} />`,
  'fancy-gravity': `<FancyGravity>{bodies}</FancyGravity>`,
  'fancy-basic-number-ticker': `<FancyBasicNumberTicker from={0} target={128} />`,
  'fancy-breathing-text': `<FancyBreathingText fromFontVariationSettings="'wght' 300" toFontVariationSettings="'wght' 700">Purring</FancyBreathingText>`,
  'fancy-letter-3d-swap': `<FancyLetter3dSwap rotateDirection="top">Hover to flip</FancyLetter3dSwap>`,
  'fancy-letter-swap-forward-anim': `<FancyLetterSwapForwardAnim label="Moon Cat Archive" />`,
  'fancy-letter-swap-pingpong-anim': `<FancyLetterSwapPingpongAnim label="Flawik Components" />`,
  'fancy-random-letter-swap-forward-anim': `<FancyRandomLetterSwapForwardAnim label="Miso on Keyboard" />`,
  'fancy-random-letter-swap-pingpong-anim': `<FancyRandomLetterSwapPingpongAnim label="Nori Watches Birds" />`,
  'fancy-scramble-hover': `<FancyScrambleHover text="Flawik Cat Index" sequential />`,
  'fancy-scramble-in': `<FancyScrambleIn text="Cataloguing 14 sleeping cats" />`,
  'fancy-scroll-and-swap-text': `<FancyScrollAndSwapText containerRef={scrollRef}>Flawik Library</FancyScrollAndSwapText>`,
  'fancy-text-along-path': `<FancyTextAlongPath path={d} text="MOON CAT ARCHIVE • " />`,
  'fancy-text-cursor-proximity': `<FancyTextCursorProximity containerRef={ref} radius={90}>Moon Cat Watch</FancyTextCursorProximity>`,
  'fancy-text-highlighter': `<FancyTextHighlighter triggerType="hover" direction="ltr">moon cat notes</FancyTextHighlighter>`,
  'fancy-text-rotate': `<FancyTextRotate texts={['Monochrome', 'Tactile']} />`,
  'fancy-underline-center': `<FancyUnderlineCenter>Moon Cat Index</FancyUnderlineCenter>`,
  'fancy-underline-comes-in-goes-out': `<FancyUnderlineComesInGoesOut direction="left">Catnap Schedule</FancyUnderlineComesInGoesOut>`,
  'fancy-underline-goes-out-comes-in': `<FancyUnderlineGoesOutComesIn direction="left">Shelf Inventory</FancyUnderlineGoesOutComesIn>`,
  'fancy-underline-to-background': `<FancyUnderlineToBackground>Flawik Catalog</FancyUnderlineToBackground>`,
  'fancy-variable-font-and-cursor': `<FancyVariableFontAndCursor containerRef={ref}>Variable Weight</FancyVariableFontAndCursor>`,
  'fancy-variable-font-cursor-proximity': `<FancyVariableFontCursorProximity containerRef={ref}>Cats in Sunlight</FancyVariableFontCursorProximity>`,
  'fancy-variable-font-hover-by-letter': `<FancyVariableFontHoverByLetter label="Library Shelf" />`,
  'fancy-variable-font-hover-by-random-letter': `<FancyVariableFontHoverByRandomLetter label="Nori Naps Here" />`,
  'fancy-vertical-cut-reveal': `<FancyVerticalCutReveal splitBy="words">Quiet cats, crisp components.</FancyVerticalCutReveal>`,
  'paper-mesh-gradient': `import PaperMeshGradient from './components/ui/PaperMeshGradient';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperMeshGradient />
</div>`,
  'paper-smoke-ring': `import PaperSmokeRing from './components/ui/PaperSmokeRing';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperSmokeRing />
</div>`,
  'paper-neuro-noise': `import PaperNeuroNoise from './components/ui/PaperNeuroNoise';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperNeuroNoise />
</div>`,
  'paper-dot-orbit': `import PaperDotOrbit from './components/ui/PaperDotOrbit';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperDotOrbit />
</div>`,
  'paper-dot-grid': `import PaperDotGrid from './components/ui/PaperDotGrid';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperDotGrid />
</div>`,
  'paper-simplex-noise': `import PaperSimplexNoise from './components/ui/PaperSimplexNoise';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperSimplexNoise />
</div>`,
  'paper-metaballs': `import PaperMetaballs from './components/ui/PaperMetaballs';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperMetaballs />
</div>`,
  'paper-waves': `import PaperWaves from './components/ui/PaperWaves';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperWaves />
</div>`,
  'paper-perlin-noise': `import PaperPerlinNoise from './components/ui/PaperPerlinNoise';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperPerlinNoise />
</div>`,
  'paper-voronoi': `import PaperVoronoi from './components/ui/PaperVoronoi';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperVoronoi />
</div>`,
  'paper-warp': `import PaperWarp from './components/ui/PaperWarp';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperWarp />
</div>`,
  'paper-god-rays': `import PaperGodRays from './components/ui/PaperGodRays';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperGodRays />
</div>`,
  'paper-spiral': `import PaperSpiral from './components/ui/PaperSpiral';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperSpiral />
</div>`,
  'paper-swirl': `import PaperSwirl from './components/ui/PaperSwirl';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperSwirl />
</div>`,
  'paper-dithering': `import PaperDithering from './components/ui/PaperDithering';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperDithering />
</div>`,
  'paper-grain-gradient': `import PaperGrainGradient from './components/ui/PaperGrainGradient';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperGrainGradient />
</div>`,
  'paper-pulsing-border': `import PaperPulsingBorder from './components/ui/PaperPulsingBorder';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperPulsingBorder />
</div>`,
  'paper-color-panels': `import PaperColorPanels from './components/ui/PaperColorPanels';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperColorPanels />
</div>`,
  'paper-static-mesh-gradient': `import PaperStaticMeshGradient from './components/ui/PaperStaticMeshGradient';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperStaticMeshGradient />
</div>`,
  'paper-static-radial-gradient': `import PaperStaticRadialGradient from './components/ui/PaperStaticRadialGradient';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperStaticRadialGradient />
</div>`,
  'paper-paper-texture': `import PaperPaperTexture from './components/ui/PaperPaperTexture';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperPaperTexture />
</div>`,
  'paper-fluted-glass': `import PaperFlutedGlass from './components/ui/PaperFlutedGlass';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperFlutedGlass />
</div>`,
  'paper-water': `import PaperWater from './components/ui/PaperWater';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperWater />
</div>`,
  'paper-image-dithering': `import PaperImageDithering from './components/ui/PaperImageDithering';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperImageDithering />
</div>`,
  'paper-lens-distortion': `import PaperLensDistortion from './components/ui/PaperLensDistortion';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperLensDistortion />
</div>`,
  'paper-heatmap': `import PaperHeatmap from './components/ui/PaperHeatmap';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperHeatmap />
</div>`,
  'paper-liquid-metal': `import PaperLiquidMetal from './components/ui/PaperLiquidMetal';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperLiquidMetal />
</div>`,
  'paper-halftone-dots': `import PaperHalftoneDots from './components/ui/PaperHalftoneDots';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperHalftoneDots />
</div>`,
  'paper-halftone-cmyk': `import PaperHalftoneCmyk from './components/ui/PaperHalftoneCmyk';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperHalftoneCmyk />
</div>`,
  'paper-gem-smoke': `import PaperGemSmoke from './components/ui/PaperGemSmoke';

<div className="relative h-72 w-full overflow-hidden rounded-2xl">
  <PaperGemSmoke />
</div>`,
  'rb-split-text': `<RbSplitText text="Miso naps on the sunny library shelf" by="chars" />`,
  'rb-blur-text': `<RbBlurText text="Quiet purrs fill the reading room" direction="up" />`,
  'rb-circular-text': `<RbCircularText text="FLAWIK * CATS * LIBRARY * " onHover="slow" />`,
  'rb-text-type': `<RbTextType phrases={['Miso is inspecting the bookshelf.']} />`,
  'rb-shuffle': `<RbShuffle text="CATNIP ARCHIVE" triggerKey={1} />`,
  'rb-text-pressure': `<RbTextPressure text="WHISKERS" maxScaleY={1.45} />`,
  'rb-curved-loop': `<RbCurvedLoop curveHeight={38} />`,
  'rb-fuzzy-text': `<RbFuzzyText text="CATNIP" intensity={0.25} />`,
  'rb-falling-text': `<RbFallingText text="Miso knocked three books off the top shelf" />`,
  'rb-text-cursor': `<RbTextCursor text="MEOW" />`,
  'rb-decrypted-text': `<RbDecryptedText text="INDEX: FELINE-042" />`,
  'rb-variable-proximity': `<RbVariableProximity text="Move close to wake Miso" radius={90} />`,
  'rb-scrambled-text': `<RbScrambledText radius={75} />`,
  'rb-rotating-text': `<RbRotatingText prefix="Built for" words={['curious cats', 'clean libraries']} />`,
  'rb-animated-content': `<RbAnimatedContent direction="vertical" distance={28}>...</RbAnimatedContent>`,
  'rb-fade-content': `<RbFadeContent blur>{children}</RbFadeContent>`,
  'rb-pixel-transition': `<RbPixelTransition firstContent={...} secondContent={...} />`,
  'rb-magnet-lines': `<RbMagnetLines rows={6} columns={9} />`,
  'rb-star-border': `<RbStarBorder onClick={handleClick}>Open cat catalog</RbStarBorder>`,
  'rb-logo-loop': `<RbLogoLoop items={['Miso UI', 'Biscuit Kit']} />`,
  'rb-target-cursor': `<RbTargetCursor targets={['Miso', 'Biscuit', 'Nori', 'Tuna']} />`,
  'rb-metallic-paint': `<RbMetallicPaint label="FLAWIK" />`,
  'rb-crosshair': `<RbCrosshair><div>Catnip Coordinates</div></RbCrosshair>`,
  'rb-ribbons': `<RbRibbons />`,
  'rb-splash-cursor': `<RbSplashCursor />`,
  'rb-cubes': `<RbCubes gridSize={4} />`,
  'rb-shape-blur': `<RbShapeBlur shape="circle" />`,
  'rb-pixel-trail': `<RbPixelTrail pixelSize={20} />`,
  'rb-meta-balls': `<RbMetaBalls />`,
  'rb-blob-cursor': `<RbBlobCursor />`,
  'rb-flying-posters': `<RbFlyingPosters />`,
  'rb-profile-card': `<RbProfileCard name="Miso" handle="@miso.archivist" />`,
  'rb-decay-card': `<RbDecayCard title="Biscuit" subtitle="Paperweight Division" />`,
  'rb-pixel-card': `<RbPixelCard title="Nori" />`,
  'rb-reflective-card': `<RbReflectiveCard title="Tuna" subtitle="Night Shift Watcher" />`,
  'rb-fluid-glass': `<RbFluidGlass title="Glass Lens" />`,
  'rb-masonry': `<RbMasonry />`,
  'rb-bounce-cards': `<RbBounceCards />`,
  'rb-chroma-grid': `<RbChromaGrid />`,
  'rb-bubble-menu': `<RbBubbleMenu links={['Catalog', 'Cats', 'Recipes']} />`,
  'rb-card-nav': `<RbCardNav />`,
  'rb-pill-nav': `<RbPillNav items={['All', 'Text', 'Motion', 'Cards']} />`,
  'rb-staggered-menu': `<RbStaggeredMenu />`,
  'rb-flowing-menu': `<RbFlowingMenu />`,
  'rb-infinite-menu': `<RbInfiniteMenu />`,
  'rb-gooey-nav': `<RbGooeyNav items={['Miso', 'Biscuit', 'Nori', 'Tuna']} />`,
  'rb-circular-gallery': `<RbCircularGallery />`,
  'rb-card-swap': `<RbCardSwap />`,
  'rb-tilted-card': `<RbTiltedCard title="Pebble" maxTilt={14} />`,
  'rb-liquid-chrome': `<RbLiquidChrome />`,
  'rb-iridescence': `<RbIridescence />`,
  'rb-liquid-ether': `<RbLiquidEther />`,
  'rb-color-bends': `<RbColorBends />`,
  'rb-faulty-terminal': `<RbFaultyTerminal />`,
  'rb-floating-lines': `<RbFloatingLines lineCount={8} />`,
  'rb-light-pillar': `<RbLightPillar />`,
  'rb-grainient': `<RbGrainient />`,
  'rb-dark-veil': `<RbDarkVeil />`,
  'rb-galaxy': `<RbGalaxy starCount={90} />`,
  'rb-lightning': `<RbLightning />`,
  'rb-ballpit': `<RbBallpit count={24} />`,
  'rb-squares': `<RbSquares squareSize={32} />`,
  'rb-grid-distortion': `<RbGridDistortion spacing={24} />`,
  'rb-balatro': `<RbBalatro />`,
  'rb-threads': `<RbThreads count={12} />`,
  'rb-grid-motion': `<RbGridMotion />`,
  'rb-laser-flow': `<RbLaserFlow />`,
  'rb-line-waves': `<RbLineWaves count={10} />`,
  'rb-shape-grid': `<RbShapeGrid shape="circle" spacing={30} />`,
  'rb-grid-scan': `<RbGridScan />`,
  'cult-bg-animate-button': `import CultBgAnimateButton from './components/ui/CultBgAnimateButton';

<CultBgAnimateButton />`,
  'cult-bg-media': `import CultBgMedia from './components/ui/CultBgMedia';

<CultBgMedia />`,
  'cult-bg-animated-fractal-dot-grid': `import CultBgAnimatedFractalDotGrid from './components/ui/CultBgAnimatedFractalDotGrid';

<CultBgAnimatedFractalDotGrid />`,
  'cult-bg-animated-gradient': `import CultBgAnimatedGradient from './components/ui/CultBgAnimatedGradient';

<CultBgAnimatedGradient />`,
  'cult-bg-image-texture': `import CultBgImageTexture from './components/ui/CultBgImageTexture';

<CultBgImageTexture />`,
  'cult-stripe-bg-guides': `import CultStripeBgGuides from './components/ui/CultStripeBgGuides';

<CultStripeBgGuides />`,
  'cult-texture-overlay': `import CultTextureOverlay from './components/ui/CultTextureOverlay';

<CultTextureOverlay />`,
  'cult-shader-lens-blur': `import CultShaderLensBlur from './components/ui/CultShaderLensBlur';

<CultShaderLensBlur />`,
  'cult-hero-dithering': `import CultHeroDithering from './components/ui/CultHeroDithering';

<CultHeroDithering />`,
  'cult-hero-color-panel': `import CultHeroColorPanel from './components/ui/CultHeroColorPanel';

<CultHeroColorPanel />`,
  'cult-hero-static-radial-gradient': `import CultHeroStaticRadialGradient from './components/ui/CultHeroStaticRadialGradient';

<CultHeroStaticRadialGradient />`,
  'cult-hero-liquid-metal': `import CultHeroLiquidMetal from './components/ui/CultHeroLiquidMetal';

<CultHeroLiquidMetal />`,
  'cult-gradient-heading': `import CultGradientHeading from './components/ui/CultGradientHeading';

<CultGradientHeading />`,
  'cult-text-gif': `import CultTextGif from './components/ui/CultTextGif';

<CultTextGif />`,
  'cult-pixel-heading-character': `import CultPixelHeadingCharacter from './components/ui/CultPixelHeadingCharacter';

<CultPixelHeadingCharacter />`,
  'cult-pixel-heading-word': `import CultPixelHeadingWord from './components/ui/CultPixelHeadingWord';

<CultPixelHeadingWord />`,
  'cult-pixel-paragraph-words': `import CultPixelParagraphWords from './components/ui/CultPixelParagraphWords';

<CultPixelParagraphWords />`,
  'cult-pixel-paragraph-words-inverse': `import CultPixelParagraphWordsInverse from './components/ui/CultPixelParagraphWordsInverse';

<CultPixelParagraphWordsInverse />`,
  'cult-neumorph-eyebrow': `import CultNeumorphEyebrow from './components/ui/CultNeumorphEyebrow';

<CultNeumorphEyebrow />`,
  'cult-gradient-button-group': `import CultGradientButtonGroup from './components/ui/CultGradientButtonGroup';

<CultGradientButtonGroup />`,
  'cult-organic-button': `import CultOrganicButton from './components/ui/CultOrganicButton';

<CultOrganicButton />`,
  'cult-base-select': `import CultBaseSelect from './components/ui/CultBaseSelect';

<CultBaseSelect />`,
  'cult-base-tooltip': `import CultBaseTooltip from './components/ui/CultBaseTooltip';

<CultBaseTooltip />`,
  'cult-color-picker': `import CultColorPicker from './components/ui/CultColorPicker';

<CultColorPicker />`,
  'cult-file-icons': `import CultFileIcons from './components/ui/CultFileIcons';

<CultFileIcons />`,
  'cult-halo-search': `import CultHaloSearch from './components/ui/CultHaloSearch';

<CultHaloSearch />`,
  'cult-halo-button': `import CultHaloButton from './components/ui/CultHaloButton';

<CultHaloButton />`,
  'cult-halo-card': `import CultHaloCard from './components/ui/CultHaloCard';

<CultHaloCard />`,
  'cult-halo-tabs': `import CultHaloTabs from './components/ui/CultHaloTabs';

<CultHaloTabs />`,
  'cult-halo-toggle-group': `import CultHaloToggleGroup from './components/ui/CultHaloToggleGroup';

<CultHaloToggleGroup />`,
  'cult-halo-input': `import CultHaloInput from './components/ui/CultHaloInput';

<CultHaloInput />`,
  'cult-halo-field': `import CultHaloField from './components/ui/CultHaloField';

<CultHaloField />`,
  'cult-halo-badge': `import CultHaloBadge from './components/ui/CultHaloBadge';

<CultHaloBadge />`,
  'cult-halo-select': `import CultHaloSelect from './components/ui/CultHaloSelect';

<CultHaloSelect />`,
  'cult-tweet-grid': `import CultTweetGrid from './components/ui/CultTweetGrid';

<CultTweetGrid />`,
  'cult-dither-image': `import CultDitherImage from './components/ui/CultDitherImage';

<CultDitherImage />`,
  'cult-expandable': `import CultExpandable from './components/ui/CultExpandable';

<CultExpandable />`,
  'cult-hover-video-player': `import CultHoverVideoPlayer from './components/ui/CultHoverVideoPlayer';

<CultHoverVideoPlayer />`,
  'cult-youtube-video-player': `import CultYoutubeVideoPlayer from './components/ui/CultYoutubeVideoPlayer';

<CultYoutubeVideoPlayer />`,
  'cult-ai-instructions': `import CultAiInstructions from './components/ui/CultAiInstructions';

<CultAiInstructions />`,
  'cult-intro-disclosure': `import CultIntroDisclosure from './components/ui/CultIntroDisclosure';

<CultIntroDisclosure />`,
  'cult-onboarding': `import CultOnboarding from './components/ui/CultOnboarding';

<CultOnboarding />`,
  'cult-mock-browser-window': `import CultMockBrowserWindow from './components/ui/CultMockBrowserWindow';

<CultMockBrowserWindow />`,
  'cult-shadow-card': `import CultShadowCard from './components/ui/CultShadowCard';

<CultShadowCard />`,
  'cult-organic-card': `import CultOrganicCard from './components/ui/CultOrganicCard';

<CultOrganicCard />`,
  'cult-organic-card-small': `import CultOrganicCardSmall from './components/ui/CultOrganicCardSmall';

<CultOrganicCardSmall />`,
  'cult-apple-iphone-17-pro': `import CultAppleIphone17Pro from './components/ui/CultAppleIphone17Pro';

<CultAppleIphone17Pro />`,
  'cult-apple-watch-ultra': `import CultAppleWatchUltra from './components/ui/CultAppleWatchUltra';

<CultAppleWatchUltra />`,
  'cult-mac-screen': `import CultMacScreen from './components/ui/CultMacScreen';

<CultMacScreen />`,
  'cult-apple-pro-display-xdr': `import CultAppleProDisplayXdr from './components/ui/CultAppleProDisplayXdr';

<CultAppleProDisplayXdr />`,
  'cult-marketing-hero-analytics': `import CultMarketingHeroAnalytics from './components/ui/CultMarketingHeroAnalytics';

<CultMarketingHeroAnalytics />`,
  'cult-marketing-feature-code': `import CultMarketingFeatureCode from './components/ui/CultMarketingFeatureCode';

<CultMarketingFeatureCode />`,
  'cult-feature-sticky-section': `import CultFeatureStickySection from './components/ui/CultFeatureStickySection';

<CultFeatureStickySection />`,
  'cult-svg-shapes': `import CultSvgShapes from './components/ui/CultSvgShapes';

<CultSvgShapes />`,
  'cult-svg-shapes-animated': `import CultSvgShapesAnimated from './components/ui/CultSvgShapesAnimated';

<CultSvgShapesAnimated />`,
  'cult-svg-bands': `import CultSvgBands from './components/ui/CultSvgBands';

<CultSvgBands />`,
  'cult-squiggle-arrow': `import CultSquiggleArrow from './components/ui/CultSquiggleArrow';

<CultSquiggleArrow />`,
  'cult-gateway-endpoint-illustration': `import CultGatewayEndpointIllustration from './components/ui/CultGatewayEndpointIllustration';

<CultGatewayEndpointIllustration />`,
  'cult-gateway-route-illustration': `import CultGatewayRouteIllustration from './components/ui/CultGatewayRouteIllustration';

<CultGatewayRouteIllustration />`,
  'cult-gateway-svg-illustration': `import CultGatewaySvgIllustration from './components/ui/CultGatewaySvgIllustration';

<CultGatewaySvgIllustration />`,
  'cult-illustration-card-grid': `import CultIllustrationCardGrid from './components/ui/CultIllustrationCardGrid';

<CultIllustrationCardGrid />`,
  'cult-illustration-cursor': `import CultIllustrationCursor from './components/ui/CultIllustrationCursor';

<CultIllustrationCursor />`,
  'cult-illustration-comment-bubble': `import CultIllustrationCommentBubble from './components/ui/CultIllustrationCommentBubble';

<CultIllustrationCommentBubble />`,
  'cult-illustration-fluid-rendering': `import CultIllustrationFluidRendering from './components/ui/CultIllustrationFluidRendering';

<CultIllustrationFluidRendering />`,
  'cult-illustration-globe-vercel': `import CultIllustrationGlobeVercel from './components/ui/CultIllustrationGlobeVercel';

<CultIllustrationGlobeVercel />`,
  'cult-illustration-graph': `import CultIllustrationGraph from './components/ui/CultIllustrationGraph';

<CultIllustrationGraph />`,
  'cult-tabs-illustration-vercel': `import CultTabsIllustrationVercel from './components/ui/CultTabsIllustrationVercel';

<CultTabsIllustrationVercel />`,
  'cult-fluid-ai-workloads': `import CultFluidAiWorkloads from './components/ui/CultFluidAiWorkloads';

<CultFluidAiWorkloads />`,
  'kokonut-command-button': `<KokonutCommandButton />`,
  'kokonut-halftone-background': `<KokonutHalftoneBackground />`,
  'kokonut-shape-hero': `<KokonutShapeHero />`,
  'kokonut-carousel-cards': `<KokonutCarouselCards />`,
  'kokonut-ai-input-search': `<KokonutAiInputSearch />`,
  'kokonut-cradle-text': `<KokonutCradleText />`,
  'kokonut-background-paths': `<KokonutBackgroundPaths />`,
  'kokonut-dot-field': `<KokonutDotField />`,
  'kokonut-topo-background': `<KokonutTopoBackground />`,
  'kokonut-drape-background': `<KokonutDrapeBackground />`,
  'kokonut-smooth-tab': `<KokonutSmoothTab />`,
  'kokonut-liquid-slider': `<KokonutLiquidSlider />`,
  'kokonut-switch-button': `<KokonutSwitchButton />`,
  'kokonut-tear-button': `<KokonutTearButton />`,
  'kokonut-bell-button': `<KokonutBellButton />`,
  'kokonut-v0-button': `<KokonutV0Button />`,
  'kokonut-ai-loading': `<KokonutAiLoading />`,
  'kokonut-spending-ring': `<KokonutSpendingRing />`,
  'kokonut-extruded-text': `<KokonutExtrudedText />`,
  'kokonut-scroll-index': `<KokonutScrollIndex />`,
  'kokonut-plucked-text': `<KokonutPluckedText />`,
  'kokonut-dynamic-text': `<KokonutDynamicText />`,
  'kokonut-particle-button': `<KokonutParticleButton />`,
  'kokonut-profile-dropdown': `<KokonutProfileDropdown />`,
  'kokonut-loader': `<KokonutLoader />`,
  'kokonut-slide-text-button': `<KokonutSlideTextButton />`,
  'kokonut-lightbox-grid': `<KokonutLightboxGrid />`,
  'kokonut-stack-panel': `<KokonutStackPanel />`,
  'kokonut-page-flip': `<KokonutPageFlip />`,
  'kokonut-ai-vision': `<KokonutAiVision />`,
  'kokonut-ai-sketch': `<KokonutAiSketch />`,
  'kokonut-ai-3d-model': `<KokonutAi3dModel />`,
  'kokonut-ai-chat': `<KokonutAiChat />`,
  'kokonut-ai-reasoning': `<KokonutAiReasoning />`,
  'kokonut-ai-checkout': `<KokonutAiCheckout />`,
  'kokonut-ai-connect': `<KokonutAiConnect />`,
  'kokonut-ai-order-status': `<KokonutAiOrderStatus />`,
  'kokonut-ai-upload': `<KokonutAiUpload />`,
  'kokonut-stacked-empty-state': `<KokonutStackedEmptyState />`,
  'kokonut-platform-picker': `<KokonutPlatformPicker />`,
  'kokonut-ai-post': `<KokonutAiPost />`,
  'kokonut-ai-composer': `<KokonutAiComposer />`,
  'kokonut-marker-text': `<KokonutMarkerText />`,
  'kokonut-ink-background': `<KokonutInkBackground />`,
  'kokonut-rain-glass-background': `<KokonutRainGlassBackground />`,
  'kokonut-shadow-text': `<KokonutShadowText />`,
  'kokonut-cart-button': `<KokonutCartButton />`,
  'kokonut-card-field': `<KokonutCardField />`,
  'kokonut-stay-picker': `<KokonutStayPicker />`,
  'kokonut-location-picker': `<KokonutLocationPicker />`,
  'kokonut-promise-toast': `<KokonutPromiseToast />`,
  'kokonut-inline-alert': `<KokonutInlineAlert />`,
  'kokonut-balloon-text': `<KokonutBalloonText />`,
  'kokonut-break-glass-button': `<KokonutBreakGlassButton />`,
  'kokonut-lenticular-card': `<KokonutLenticularCard />`,
  'animata-alarm-clock': `import AnimataAlarmClockShowcase from "@/components/ui/AnimataAlarmClockShowcase";

export default function Demo() {
  return <AnimataAlarmClockShowcase />;
}`,
  'animata-algolia-blue-button': `import AnimataAlgoliaBlueButtonShowcase from "@/components/ui/AnimataAlgoliaBlueButtonShowcase";

export default function Demo() {
  return <AnimataAlgoliaBlueButtonShowcase />;
}`,
  'animata-algolia-white-button': `import AnimataAlgoliaWhiteButtonShowcase from "@/components/ui/AnimataAlgoliaWhiteButtonShowcase";

export default function Demo() {
  return <AnimataAlgoliaWhiteButtonShowcase />;
}`,
  'animata-animated-border-trail': `import AnimataAnimatedBorderTrailShowcase from "@/components/ui/AnimataAnimatedBorderTrailShowcase";

export default function Demo() {
  return <AnimataAnimatedBorderTrailShowcase />;
}`,
  'animata-animated-dock': `import AnimataAnimatedDockShowcase from "@/components/ui/AnimataAnimatedDockShowcase";

export default function Demo() {
  return <AnimataAnimatedDockShowcase />;
}`,
  'animata-animatedtimeline': `import AnimataAnimatedtimelineShowcase from "@/components/ui/AnimataAnimatedtimelineShowcase";

export default function Demo() {
  return <AnimataAnimatedtimelineShowcase />;
}`,
  'animata-announcement-ribbon': `import AnimataAnnouncementRibbonShowcase from "@/components/ui/AnimataAnnouncementRibbonShowcase";

export default function Demo() {
  return <AnimataAnnouncementRibbonShowcase />;
}`,
  'animata-aperture-reveal': `import AnimataApertureRevealShowcase from "@/components/ui/AnimataApertureRevealShowcase";

export default function Demo() {
  return <AnimataApertureRevealShowcase />;
}`,
  'animata-arrow-button': `import AnimataArrowButtonShowcase from "@/components/ui/AnimataArrowButtonShowcase";

export default function Demo() {
  return <AnimataArrowButtonShowcase />;
}`,
  'animata-ascii-image': `import AnimataAsciiImageShowcase from "@/components/ui/AnimataAsciiImageShowcase";

export default function Demo() {
  return <AnimataAsciiImageShowcase />;
}`,
  'animata-avatar-list': `import AnimataAvatarListShowcase from "@/components/ui/AnimataAvatarListShowcase";

export default function Demo() {
  return <AnimataAvatarListShowcase />;
}`,
  'animata-bar-chart': `import AnimataBarChartShowcase from "@/components/ui/AnimataBarChartShowcase";

export default function Demo() {
  return <AnimataBarChartShowcase />;
}`,
  'animata-battery-level': `import AnimataBatteryLevelShowcase from "@/components/ui/AnimataBatteryLevelShowcase";

export default function Demo() {
  return <AnimataBatteryLevelShowcase />;
}`,
  'animata-battery': `import AnimataBatteryShowcase from "@/components/ui/AnimataBatteryShowcase";

export default function Demo() {
  return <AnimataBatteryShowcase />;
}`,
  'animata-blur-out-up': `import AnimataBlurOutUpShowcase from "@/components/ui/AnimataBlurOutUpShowcase";

export default function Demo() {
  return <AnimataBlurOutUpShowcase />;
}`,
  'animata-blur-stack-card': `import AnimataBlurStackCardShowcase from "@/components/ui/AnimataBlurStackCardShowcase";

export default function Demo() {
  return <AnimataBlurStackCardShowcase />;
}`,
  'animata-bold-copy': `import AnimataBoldCopyShowcase from "@/components/ui/AnimataBoldCopyShowcase";

export default function Demo() {
  return <AnimataBoldCopyShowcase />;
}`,
  'animata-bottom-up-letters': `import AnimataBottomUpLettersShowcase from "@/components/ui/AnimataBottomUpLettersShowcase";

export default function Demo() {
  return <AnimataBottomUpLettersShowcase />;
}`,
  'animata-calendar-event': `import AnimataCalendarEventShowcase from "@/components/ui/AnimataCalendarEventShowcase";

export default function Demo() {
  return <AnimataCalendarEventShowcase />;
}`,
  'animata-calendar-widget': `import AnimataCalendarWidgetShowcase from "@/components/ui/AnimataCalendarWidgetShowcase";

export default function Demo() {
  return <AnimataCalendarWidgetShowcase />;
}`,
  'animata-calorie-counter': `import AnimataCalorieCounterShowcase from "@/components/ui/AnimataCalorieCounterShowcase";

export default function Demo() {
  return <AnimataCalorieCounterShowcase />;
}`,
  'animata-card-comment': `import AnimataCardCommentShowcase from "@/components/ui/AnimataCardCommentShowcase";

export default function Demo() {
  return <AnimataCardCommentShowcase />;
}`,
  'animata-card-stack-profile': `import AnimataCardStackProfileShowcase from "@/components/ui/AnimataCardStackProfileShowcase";

export default function Demo() {
  return <AnimataCardStackProfileShowcase />;
}`,
  'animata-case-study-card': `import AnimataCaseStudyCardShowcase from "@/components/ui/AnimataCaseStudyCardShowcase";

export default function Demo() {
  return <AnimataCaseStudyCardShowcase />;
}`,
  'animata-category-glyphs': `import AnimataCategoryGlyphsShowcase from "@/components/ui/AnimataCategoryGlyphsShowcase";

export default function Demo() {
  return <AnimataCategoryGlyphsShowcase />;
}`,
  'animata-category-skeleton': `import AnimataCategorySkeletonShowcase from "@/components/ui/AnimataCategorySkeletonShowcase";

export default function Demo() {
  return <AnimataCategorySkeletonShowcase />;
}`,
  'animata-circular-text': `import AnimataCircularTextShowcase from "@/components/ui/AnimataCircularTextShowcase";

export default function Demo() {
  return <AnimataCircularTextShowcase />;
}`,
  'animata-clock-with-photo': `import AnimataClockWithPhotoShowcase from "@/components/ui/AnimataClockWithPhotoShowcase";

export default function Demo() {
  return <AnimataClockWithPhotoShowcase />;
}`,
  'animata-code': `import AnimataCodeShowcase from "@/components/ui/AnimataCodeShowcase";

export default function Demo() {
  return <AnimataCodeShowcase />;
}`,
  'animata-collab-card': `import AnimataCollabCardShowcase from "@/components/ui/AnimataCollabCardShowcase";

export default function Demo() {
  return <AnimataCollabCardShowcase />;
}`,
  'animata-confirmation-message': `import AnimataConfirmationMessageShowcase from "@/components/ui/AnimataConfirmationMessageShowcase";

export default function Demo() {
  return <AnimataConfirmationMessageShowcase />;
}`,
  'animata-cookie-banner': `import AnimataCookieBannerShowcase from "@/components/ui/AnimataCookieBannerShowcase";

export default function Demo() {
  return <AnimataCookieBannerShowcase />;
}`,
  'animata-counter': `import AnimataCounterShowcase from "@/components/ui/AnimataCounterShowcase";

export default function Demo() {
  return <AnimataCounterShowcase />;
}`,
  'animata-crt-screen': `import AnimataCrtScreenShowcase from "@/components/ui/AnimataCrtScreenShowcase";

export default function Demo() {
  return <AnimataCrtScreenShowcase />;
}`,
  'animata-cursor-tracker': `import AnimataCursorTrackerShowcase from "@/components/ui/AnimataCursorTrackerShowcase";

export default function Demo() {
  return <AnimataCursorTrackerShowcase />;
}`,
  'animata-cycle-text': `import AnimataCycleTextShowcase from "@/components/ui/AnimataCycleTextShowcase";

export default function Demo() {
  return <AnimataCycleTextShowcase />;
}`,
  'animata-cycling': `import AnimataCyclingShowcase from "@/components/ui/AnimataCyclingShowcase";

export default function Demo() {
  return <AnimataCyclingShowcase />;
}`,
  'animata-delivery-card': `import AnimataDeliveryCardShowcase from "@/components/ui/AnimataDeliveryCardShowcase";

export default function Demo() {
  return <AnimataDeliveryCardShowcase />;
}`,
  'animata-diagonal-lines': `import AnimataDiagonalLinesShowcase from "@/components/ui/AnimataDiagonalLinesShowcase";

export default function Demo() {
  return <AnimataDiagonalLinesShowcase />;
}`,
  'animata-direction-card': `import AnimataDirectionCardShowcase from "@/components/ui/AnimataDirectionCardShowcase";

export default function Demo() {
  return <AnimataDirectionCardShowcase />;
}`,
  'animata-disclose-image': `import AnimataDiscloseImageShowcase from "@/components/ui/AnimataDiscloseImageShowcase";

export default function Demo() {
  return <AnimataDiscloseImageShowcase />;
}`,
  'animata-dither-image': `import AnimataDitherImageShowcase from "@/components/ui/AnimataDitherImageShowcase";

export default function Demo() {
  return <AnimataDitherImageShowcase />;
}`,
  'animata-dot': `import AnimataDotShowcase from "@/components/ui/AnimataDotShowcase";

export default function Demo() {
  return <AnimataDotShowcase />;
}`,
  'animata-double-underline': `import AnimataDoubleUnderlineShowcase from "@/components/ui/AnimataDoubleUnderlineShowcase";

export default function Demo() {
  return <AnimataDoubleUnderlineShowcase />;
}`,
  'animata-duolingo': `import AnimataDuolingoShowcase from "@/components/ui/AnimataDuolingoShowcase";

export default function Demo() {
  return <AnimataDuolingoShowcase />;
}`,
  'animata-eight': `import AnimataEightShowcase from "@/components/ui/AnimataEightShowcase";

export default function Demo() {
  return <AnimataEightShowcase />;
}`,
  'animata-eleven': `import AnimataElevenShowcase from "@/components/ui/AnimataElevenShowcase";

export default function Demo() {
  return <AnimataElevenShowcase />;
}`,
  'animata-email-feature-card': `import AnimataEmailFeatureCardShowcase from "@/components/ui/AnimataEmailFeatureCardShowcase";

export default function Demo() {
  return <AnimataEmailFeatureCardShowcase />;
}`,
  'animata-expandable': `import AnimataExpandableShowcase from "@/components/ui/AnimataExpandableShowcase";

export default function Demo() {
  return <AnimataExpandableShowcase />;
}`,
  'animata-expense-tracker': `import AnimataExpenseTrackerShowcase from "@/components/ui/AnimataExpenseTrackerShowcase";

export default function Demo() {
  return <AnimataExpenseTrackerShowcase />;
}`,
  'animata-external-link-button': `import AnimataExternalLinkButtonShowcase from "@/components/ui/AnimataExternalLinkButtonShowcase";

export default function Demo() {
  return <AnimataExternalLinkButtonShowcase />;
}`,
  'animata-fade-through': `import AnimataFadeThroughShowcase from "@/components/ui/AnimataFadeThroughShowcase";

export default function Demo() {
  return <AnimataFadeThroughShowcase />;
}`,
  'animata-faq': `import AnimataFaqShowcase from "@/components/ui/AnimataFaqShowcase";

export default function Demo() {
  return <AnimataFaqShowcase />;
}`,
  'animata-fibonacci-lines': `import AnimataFibonacciLinesShowcase from "@/components/ui/AnimataFibonacciLinesShowcase";

export default function Demo() {
  return <AnimataFibonacciLinesShowcase />;
}`,
  'animata-five': `import AnimataFiveShowcase from "@/components/ui/AnimataFiveShowcase";

export default function Demo() {
  return <AnimataFiveShowcase />;
}`,
  'animata-flight-widget': `import AnimataFlightWidgetShowcase from "@/components/ui/AnimataFlightWidgetShowcase";

export default function Demo() {
  return <AnimataFlightWidgetShowcase />;
}`,
  'animata-flipping-cards': `import AnimataFlippingCardsShowcase from "@/components/ui/AnimataFlippingCardsShowcase";

export default function Demo() {
  return <AnimataFlippingCardsShowcase />;
}`,
  'animata-flower-menu': `import AnimataFlowerMenuShowcase from "@/components/ui/AnimataFlowerMenuShowcase";

export default function Demo() {
  return <AnimataFlowerMenuShowcase />;
}`,
  'animata-fluid-tabs': `import AnimataFluidTabsShowcase from "@/components/ui/AnimataFluidTabsShowcase";

export default function Demo() {
  return <AnimataFluidTabsShowcase />;
}`,
  'animata-focus-blur-resolve': `import AnimataFocusBlurResolveShowcase from "@/components/ui/AnimataFocusBlurResolveShowcase";

export default function Demo() {
  return <AnimataFocusBlurResolveShowcase />;
}`,
  'animata-four': `import AnimataFourShowcase from "@/components/ui/AnimataFourShowcase";

export default function Demo() {
  return <AnimataFourShowcase />;
}`,
  'animata-fund-widget': `import AnimataFundWidgetShowcase from "@/components/ui/AnimataFundWidgetShowcase";

export default function Demo() {
  return <AnimataFundWidgetShowcase />;
}`,
  'animata-get-started-button': `import AnimataGetStartedButtonShowcase from "@/components/ui/AnimataGetStartedButtonShowcase";

export default function Demo() {
  return <AnimataGetStartedButtonShowcase />;
}`,
  'animata-gibberish-text': `import AnimataGibberishTextShowcase from "@/components/ui/AnimataGibberishTextShowcase";

export default function Demo() {
  return <AnimataGibberishTextShowcase />;
}`,
  'animata-github-card-shiny': `import AnimataGithubCardShinyShowcase from "@/components/ui/AnimataGithubCardShinyShowcase";

export default function Demo() {
  return <AnimataGithubCardShinyShowcase />;
}`,
  'animata-glass-bubble': `import AnimataGlassBubbleShowcase from "@/components/ui/AnimataGlassBubbleShowcase";

export default function Demo() {
  return <AnimataGlassBubbleShowcase />;
}`,
  'animata-glass-image': `import AnimataGlassImageShowcase from "@/components/ui/AnimataGlassImageShowcase";

export default function Demo() {
  return <AnimataGlassImageShowcase />;
}`,
  'animata-glowing-card': `import AnimataGlowingCardShowcase from "@/components/ui/AnimataGlowingCardShowcase";

export default function Demo() {
  return <AnimataGlowingCardShowcase />;
}`,
  'animata-gooey-tabs': `import AnimataGooeyTabsShowcase from "@/components/ui/AnimataGooeyTabsShowcase";

export default function Demo() {
  return <AnimataGooeyTabsShowcase />;
}`,
  'animata-gradient': `import AnimataGradientShowcase from "@/components/ui/AnimataGradientShowcase";

export default function Demo() {
  return <AnimataGradientShowcase />;
}`,
  'animata-grid': `import AnimataGridShowcase from "@/components/ui/AnimataGridShowcase";

export default function Demo() {
  return <AnimataGridShowcase />;
}`,
  'animata-halftone-image': `import AnimataHalftoneImageShowcase from "@/components/ui/AnimataHalftoneImageShowcase";

export default function Demo() {
  return <AnimataHalftoneImageShowcase />;
}`,
  'animata-hero-section': `import AnimataHeroSectionShowcase from "@/components/ui/AnimataHeroSectionShowcase";

export default function Demo() {
  return <AnimataHeroSectionShowcase />;
}`,
  'animata-hero-section-text-hover': `import AnimataHeroSectionTextHoverShowcase from "@/components/ui/AnimataHeroSectionTextHoverShowcase";

export default function Demo() {
  return <AnimataHeroSectionTextHoverShowcase />;
}`,
  'animata-hover-interaction': `import AnimataHoverInteractionShowcase from "@/components/ui/AnimataHoverInteractionShowcase";

export default function Demo() {
  return <AnimataHoverInteractionShowcase />;
}`,
  'animata-icon-ripple': `import AnimataIconRippleShowcase from "@/components/ui/AnimataIconRippleShowcase";

export default function Demo() {
  return <AnimataIconRippleShowcase />;
}`,
  'animata-image-box-shadow': `import AnimataImageBoxShadowShowcase from "@/components/ui/AnimataImageBoxShadowShowcase";

export default function Demo() {
  return <AnimataImageBoxShadowShowcase />;
}`,
  'animata-image-carousel': `import AnimataImageCarouselShowcase from "@/components/ui/AnimataImageCarouselShowcase";

export default function Demo() {
  return <AnimataImageCarouselShowcase />;
}`,
  'animata-images-reveal': `import AnimataImagesRevealShowcase from "@/components/ui/AnimataImagesRevealShowcase";

export default function Demo() {
  return <AnimataImagesRevealShowcase />;
}`,
  'animata-integration-pills': `import AnimataIntegrationPillsShowcase from "@/components/ui/AnimataIntegrationPillsShowcase";

export default function Demo() {
  return <AnimataIntegrationPillsShowcase />;
}`,
  'animata-interactive-grid': `import AnimataInteractiveGridShowcase from "@/components/ui/AnimataInteractiveGridShowcase";

export default function Demo() {
  return <AnimataInteractiveGridShowcase />;
}`,
  'animata-jitter-text': `import AnimataJitterTextShowcase from "@/components/ui/AnimataJitterTextShowcase";

export default function Demo() {
  return <AnimataJitterTextShowcase />;
}`,
  'animata-jumping-text-instagram': `import AnimataJumpingTextInstagramShowcase from "@/components/ui/AnimataJumpingTextInstagramShowcase";

export default function Demo() {
  return <AnimataJumpingTextInstagramShowcase />;
}`,
  'animata-kinetic-center-build': `import AnimataKineticCenterBuildShowcase from "@/components/ui/AnimataKineticCenterBuildShowcase";

export default function Demo() {
  return <AnimataKineticCenterBuildShowcase />;
}`,
  'animata-light-burst': `import AnimataLightBurstShowcase from "@/components/ui/AnimataLightBurstShowcase";

export default function Demo() {
  return <AnimataLightBurstShowcase />;
}`,
  'animata-line-by-line-slide': `import AnimataLineByLineSlideShowcase from "@/components/ui/AnimataLineByLineSlideShowcase";

export default function Demo() {
  return <AnimataLineByLineSlideShowcase />;
}`,
  'animata-live-score': `import AnimataLiveScoreShowcase from "@/components/ui/AnimataLiveScoreShowcase";

export default function Demo() {
  return <AnimataLiveScoreShowcase />;
}`,
  'animata-mask-reveal-up': `import AnimataMaskRevealUpShowcase from "@/components/ui/AnimataMaskRevealUpShowcase";

export default function Demo() {
  return <AnimataMaskRevealUpShowcase />;
}`,
  'animata-mask-text': `import AnimataMaskTextShowcase from "@/components/ui/AnimataMaskTextShowcase";

export default function Demo() {
  return <AnimataMaskTextShowcase />;
}`,
  'animata-menu-animation': `import AnimataMenuAnimationShowcase from "@/components/ui/AnimataMenuAnimationShowcase";

export default function Demo() {
  return <AnimataMenuAnimationShowcase />;
}`,
  'animata-metis-text': `import AnimataMetisTextShowcase from "@/components/ui/AnimataMetisTextShowcase";

export default function Demo() {
  return <AnimataMetisTextShowcase />;
}`,
  'animata-micro-scale-fade': `import AnimataMicroScaleFadeShowcase from "@/components/ui/AnimataMicroScaleFadeShowcase";

export default function Demo() {
  return <AnimataMicroScaleFadeShowcase />;
}`,
  'animata-mirror-text': `import AnimataMirrorTextShowcase from "@/components/ui/AnimataMirrorTextShowcase";

export default function Demo() {
  return <AnimataMirrorTextShowcase />;
}`,
  'animata-mobile-detail': `import AnimataMobileDetailShowcase from "@/components/ui/AnimataMobileDetailShowcase";

export default function Demo() {
  return <AnimataMobileDetailShowcase />;
}`,
  'animata-modal': `import AnimataModalShowcase from "@/components/ui/AnimataModalShowcase";

export default function Demo() {
  return <AnimataModalShowcase />;
}`,
  'animata-moving-gradient': `import AnimataMovingGradientShowcase from "@/components/ui/AnimataMovingGradientShowcase";

export default function Demo() {
  return <AnimataMovingGradientShowcase />;
}`,
  'animata-music-stack-interaction': `import AnimataMusicStackInteractionShowcase from "@/components/ui/AnimataMusicStackInteractionShowcase";

export default function Demo() {
  return <AnimataMusicStackInteractionShowcase />;
}`,
  'animata-music-widget': `import AnimataMusicWidgetShowcase from "@/components/ui/AnimataMusicWidgetShowcase";

export default function Demo() {
  return <AnimataMusicWidgetShowcase />;
}`,
  'animata-nav-tabs': `import AnimataNavTabsShowcase from "@/components/ui/AnimataNavTabsShowcase";

export default function Demo() {
  return <AnimataNavTabsShowcase />;
}`,
  'animata-nine': `import AnimataNineShowcase from "@/components/ui/AnimataNineShowcase";

export default function Demo() {
  return <AnimataNineShowcase />;
}`,
  'animata-notes': `import AnimataNotesShowcase from "@/components/ui/AnimataNotesShowcase";

export default function Demo() {
  return <AnimataNotesShowcase />;
}`,
  'animata-notice-card': `import AnimataNoticeCardShowcase from "@/components/ui/AnimataNoticeCardShowcase";

export default function Demo() {
  return <AnimataNoticeCardShowcase />;
}`,
  'animata-notification-card': `import AnimataNotificationCardShowcase from "@/components/ui/AnimataNotificationCardShowcase";

export default function Demo() {
  return <AnimataNotificationCardShowcase />;
}`,
  'animata-notify-user-info': `import AnimataNotifyUserInfoShowcase from "@/components/ui/AnimataNotifyUserInfoShowcase";

export default function Demo() {
  return <AnimataNotifyUserInfoShowcase />;
}`,
  'animata-orbiting-items3-d': `import AnimataOrbitingItems3DShowcase from "@/components/ui/AnimataOrbitingItems3DShowcase";

export default function Demo() {
  return <AnimataOrbitingItems3DShowcase />;
}`,
  'animata-orbiting-items': `import AnimataOrbitingItemsShowcase from "@/components/ui/AnimataOrbitingItemsShowcase";

export default function Demo() {
  return <AnimataOrbitingItemsShowcase />;
}`,
  'animata-per-character-rise': `import AnimataPerCharacterRiseShowcase from "@/components/ui/AnimataPerCharacterRiseShowcase";

export default function Demo() {
  return <AnimataPerCharacterRiseShowcase />;
}`,
  'animata-per-word-crossfade': `import AnimataPerWordCrossfadeShowcase from "@/components/ui/AnimataPerWordCrossfadeShowcase";

export default function Demo() {
  return <AnimataPerWordCrossfadeShowcase />;
}`,
  'animata-photo-booth': `import AnimataPhotoBoothShowcase from "@/components/ui/AnimataPhotoBoothShowcase";

export default function Demo() {
  return <AnimataPhotoBoothShowcase />;
}`,
  'animata-pricing': `import AnimataPricingShowcase from "@/components/ui/AnimataPricingShowcase";

export default function Demo() {
  return <AnimataPricingShowcase />;
}`,
  'animata-product-features': `import AnimataProductFeaturesShowcase from "@/components/ui/AnimataProductFeaturesShowcase";

export default function Demo() {
  return <AnimataProductFeaturesShowcase />;
}`,
  'animata-profile': `import AnimataProfileShowcase from "@/components/ui/AnimataProfileShowcase";

export default function Demo() {
  return <AnimataProfileShowcase />;
}`,
  'animata-receipt': `import AnimataReceiptShowcase from "@/components/ui/AnimataReceiptShowcase";

export default function Demo() {
  return <AnimataReceiptShowcase />;
}`,
  'animata-reminder': `import AnimataReminderShowcase from "@/components/ui/AnimataReminderShowcase";

export default function Demo() {
  return <AnimataReminderShowcase />;
}`,
  'animata-reminder-widget': `import AnimataReminderWidgetShowcase from "@/components/ui/AnimataReminderWidgetShowcase";

export default function Demo() {
  return <AnimataReminderWidgetShowcase />;
}`,
  'animata-report': `import AnimataReportShowcase from "@/components/ui/AnimataReportShowcase";

export default function Demo() {
  return <AnimataReportShowcase />;
}`,
  'animata-reveal-image': `import AnimataRevealImageShowcase from "@/components/ui/AnimataRevealImageShowcase";

export default function Demo() {
  return <AnimataRevealImageShowcase />;
}`,
  'animata-riso-print': `import AnimataRisoPrintShowcase from "@/components/ui/AnimataRisoPrintShowcase";

export default function Demo() {
  return <AnimataRisoPrintShowcase />;
}`,
  'animata-roll-text': `import AnimataRollTextShowcase from "@/components/ui/AnimataRollTextShowcase";

export default function Demo() {
  return <AnimataRollTextShowcase />;
}`,
  'animata-scale-down-fade': `import AnimataScaleDownFadeShowcase from "@/components/ui/AnimataScaleDownFadeShowcase";

export default function Demo() {
  return <AnimataScaleDownFadeShowcase />;
}`,
  'animata-scatter-image': `import AnimataScatterImageShowcase from "@/components/ui/AnimataScatterImageShowcase";

export default function Demo() {
  return <AnimataScatterImageShowcase />;
}`,
  'animata-score-board': `import AnimataScoreBoardShowcase from "@/components/ui/AnimataScoreBoardShowcase";

export default function Demo() {
  return <AnimataScoreBoardShowcase />;
}`,
  'animata-score-card': `import AnimataScoreCardShowcase from "@/components/ui/AnimataScoreCardShowcase";

export default function Demo() {
  return <AnimataScoreCardShowcase />;
}`,
  'animata-security-alert': `import AnimataSecurityAlertShowcase from "@/components/ui/AnimataSecurityAlertShowcase";

export default function Demo() {
  return <AnimataSecurityAlertShowcase />;
}`,
  'animata-seven': `import AnimataSevenShowcase from "@/components/ui/AnimataSevenShowcase";

export default function Demo() {
  return <AnimataSevenShowcase />;
}`,
  'animata-shader-surface': `import AnimataShaderSurfaceShowcase from "@/components/ui/AnimataShaderSurfaceShowcase";

export default function Demo() {
  return <AnimataShaderSurfaceShowcase />;
}`,
  'animata-shape-shifter': `import AnimataShapeShifterShowcase from "@/components/ui/AnimataShapeShifterShowcase";

export default function Demo() {
  return <AnimataShapeShifterShowcase />;
}`,
  'animata-shared-axis-y': `import AnimataSharedAxisYShowcase from "@/components/ui/AnimataSharedAxisYShowcase";

export default function Demo() {
  return <AnimataSharedAxisYShowcase />;
}`,
  'animata-shared-axis-z': `import AnimataSharedAxisZShowcase from "@/components/ui/AnimataSharedAxisZShowcase";

export default function Demo() {
  return <AnimataSharedAxisZShowcase />;
}`,
  'animata-shattered-glass': `import AnimataShatteredGlassShowcase from "@/components/ui/AnimataShatteredGlassShowcase";

export default function Demo() {
  return <AnimataShatteredGlassShowcase />;
}`,
  'animata-shift-tabs': `import AnimataShiftTabsShowcase from "@/components/ui/AnimataShiftTabsShowcase";

export default function Demo() {
  return <AnimataShiftTabsShowcase />;
}`,
  'animata-shimmer-sweep': `import AnimataShimmerSweepShowcase from "@/components/ui/AnimataShimmerSweepShowcase";

export default function Demo() {
  return <AnimataShimmerSweepShowcase />;
}`,
  'animata-shining-button': `import AnimataShiningButtonShowcase from "@/components/ui/AnimataShiningButtonShowcase";

export default function Demo() {
  return <AnimataShiningButtonShowcase />;
}`,
  'animata-shopping-list': `import AnimataShoppingListShowcase from "@/components/ui/AnimataShoppingListShowcase";

export default function Demo() {
  return <AnimataShoppingListShowcase />;
}`,
  'animata-short-slide-down': `import AnimataShortSlideDownShowcase from "@/components/ui/AnimataShortSlideDownShowcase";

export default function Demo() {
  return <AnimataShortSlideDownShowcase />;
}`,
  'animata-short-slide-right': `import AnimataShortSlideRightShowcase from "@/components/ui/AnimataShortSlideRightShowcase";

export default function Demo() {
  return <AnimataShortSlideRightShowcase />;
}`,
  'animata-sibling-focus-nav': `import AnimataSiblingFocusNavShowcase from "@/components/ui/AnimataSiblingFocusNavShowcase";

export default function Demo() {
  return <AnimataSiblingFocusNavShowcase />;
}`,
  'animata-six': `import AnimataSixShowcase from "@/components/ui/AnimataSixShowcase";

export default function Demo() {
  return <AnimataSixShowcase />;
}`,
  'animata-skew-image': `import AnimataSkewImageShowcase from "@/components/ui/AnimataSkewImageShowcase";

export default function Demo() {
  return <AnimataSkewImageShowcase />;
}`,
  'animata-slack-intro': `import AnimataSlackIntroShowcase from "@/components/ui/AnimataSlackIntroShowcase";

export default function Demo() {
  return <AnimataSlackIntroShowcase />;
}`,
  'animata-sleep-tracker': `import AnimataSleepTrackerShowcase from "@/components/ui/AnimataSleepTrackerShowcase";

export default function Demo() {
  return <AnimataSleepTrackerShowcase />;
}`,
  'animata-smear-image': `import AnimataSmearImageShowcase from "@/components/ui/AnimataSmearImageShowcase";

export default function Demo() {
  return <AnimataSmearImageShowcase />;
}`,
  'animata-soft-blur-in': `import AnimataSoftBlurInShowcase from "@/components/ui/AnimataSoftBlurInShowcase";

export default function Demo() {
  return <AnimataSoftBlurInShowcase />;
}`,
  'animata-speed-dial': `import AnimataSpeedDialShowcase from "@/components/ui/AnimataSpeedDialShowcase";

export default function Demo() {
  return <AnimataSpeedDialShowcase />;
}`,
  'animata-split-reveal': `import AnimataSplitRevealShowcase from "@/components/ui/AnimataSplitRevealShowcase";

export default function Demo() {
  return <AnimataSplitRevealShowcase />;
}`,
  'animata-split-text': `import AnimataSplitTextShowcase from "@/components/ui/AnimataSplitTextShowcase";

export default function Demo() {
  return <AnimataSplitTextShowcase />;
}`,
  'animata-spring-scale-in': `import AnimataSpringScaleInShowcase from "@/components/ui/AnimataSpringScaleInShowcase";

export default function Demo() {
  return <AnimataSpringScaleInShowcase />;
}`,
  'animata-stacked-sections': `import AnimataStackedSectionsShowcase from "@/components/ui/AnimataStackedSectionsShowcase";

export default function Demo() {
  return <AnimataStackedSectionsShowcase />;
}`,
  'animata-staggered-card': `import AnimataStaggeredCardShowcase from "@/components/ui/AnimataStaggeredCardShowcase";

export default function Demo() {
  return <AnimataStaggeredCardShowcase />;
}`,
  'animata-staggered-letter': `import AnimataStaggeredLetterShowcase from "@/components/ui/AnimataStaggeredLetterShowcase";

export default function Demo() {
  return <AnimataStaggeredLetterShowcase />;
}`,
  'animata-storage-status': `import AnimataStorageStatusShowcase from "@/components/ui/AnimataStorageStatusShowcase";

export default function Demo() {
  return <AnimataStorageStatusShowcase />;
}`,
  'animata-storage-widget': `import AnimataStorageWidgetShowcase from "@/components/ui/AnimataStorageWidgetShowcase";

export default function Demo() {
  return <AnimataStorageWidgetShowcase />;
}`,
  'animata-study-timer': `import AnimataStudyTimerShowcase from "@/components/ui/AnimataStudyTimerShowcase";

export default function Demo() {
  return <AnimataStudyTimerShowcase />;
}`,
  'animata-survey-card': `import AnimataSurveyCardShowcase from "@/components/ui/AnimataSurveyCardShowcase";

export default function Demo() {
  return <AnimataSurveyCardShowcase />;
}`,
  'animata-swap-card': `import AnimataSwapCardShowcase from "@/components/ui/AnimataSwapCardShowcase";

export default function Demo() {
  return <AnimataSwapCardShowcase />;
}`,
  'animata-swap-text': `import AnimataSwapTextShowcase from "@/components/ui/AnimataSwapTextShowcase";

export default function Demo() {
  return <AnimataSwapTextShowcase />;
}`,
  'animata-team-clock': `import AnimataTeamClockShowcase from "@/components/ui/AnimataTeamClockShowcase";

export default function Demo() {
  return <AnimataTeamClockShowcase />;
}`,
  'animata-ten': `import AnimataTenShowcase from "@/components/ui/AnimataTenShowcase";

export default function Demo() {
  return <AnimataTenShowcase />;
}`,
  'animata-text-animator': `import AnimataTextAnimatorShowcase from "@/components/ui/AnimataTextAnimatorShowcase";

export default function Demo() {
  return <AnimataTextAnimatorShowcase />;
}`,
  'animata-text-border-animation': `import AnimataTextBorderAnimationShowcase from "@/components/ui/AnimataTextBorderAnimationShowcase";

export default function Demo() {
  return <AnimataTextBorderAnimationShowcase />;
}`,
  'animata-text-explode-imessage': `import AnimataTextExplodeIMessageShowcase from "@/components/ui/AnimataTextExplodeIMessageShowcase";

export default function Demo() {
  return <AnimataTextExplodeIMessageShowcase />;
}`,
  'animata-text-flip': `import AnimataTextFlipShowcase from "@/components/ui/AnimataTextFlipShowcase";

export default function Demo() {
  return <AnimataTextFlipShowcase />;
}`,
  'animata-three': `import AnimataThreeShowcase from "@/components/ui/AnimataThreeShowcase";

export default function Demo() {
  return <AnimataThreeShowcase />;
}`,
  'animata-tilted-card': `import AnimataTiltedCardShowcase from "@/components/ui/AnimataTiltedCardShowcase";

export default function Demo() {
  return <AnimataTiltedCardShowcase />;
}`,
  'animata-tilted-cover': `import AnimataTiltedCoverShowcase from "@/components/ui/AnimataTiltedCoverShowcase";

export default function Demo() {
  return <AnimataTiltedCoverShowcase />;
}`,
  'animata-toggle-switch': `import AnimataToggleSwitchShowcase from "@/components/ui/AnimataToggleSwitchShowcase";

export default function Demo() {
  return <AnimataToggleSwitchShowcase />;
}`,
  'animata-top-down-letters': `import AnimataTopDownLettersShowcase from "@/components/ui/AnimataTopDownLettersShowcase";

export default function Demo() {
  return <AnimataTopDownLettersShowcase />;
}`,
  'animata-trailing-image': `import AnimataTrailingImageShowcase from "@/components/ui/AnimataTrailingImageShowcase";

export default function Demo() {
  return <AnimataTrailingImageShowcase />;
}`,
  'animata-transaction-list': `import AnimataTransactionListShowcase from "@/components/ui/AnimataTransactionListShowcase";

export default function Demo() {
  return <AnimataTransactionListShowcase />;
}`,
  'animata-transition-list': `import AnimataTransitionListShowcase from "@/components/ui/AnimataTransitionListShowcase";

export default function Demo() {
  return <AnimataTransitionListShowcase />;
}`,
  'animata-underline-hover-text': `import AnimataUnderlineHoverTextShowcase from "@/components/ui/AnimataUnderlineHoverTextShowcase";

export default function Demo() {
  return <AnimataUnderlineHoverTextShowcase />;
}`,
  'animata-vertical-tiles': `import AnimataVerticalTilesShowcase from "@/components/ui/AnimataVerticalTilesShowcase";

export default function Demo() {
  return <AnimataVerticalTilesShowcase />;
}`,
  'animata-vhs-tape': `import AnimataVhsTapeShowcase from "@/components/ui/AnimataVhsTapeShowcase";

export default function Demo() {
  return <AnimataVhsTapeShowcase />;
}`,
  'animata-video-chat': `import AnimataVideoChatShowcase from "@/components/ui/AnimataVideoChatShowcase";

export default function Demo() {
  return <AnimataVideoChatShowcase />;
}`,
  'animata-vpn-widget': `import AnimataVpnWidgetShowcase from "@/components/ui/AnimataVpnWidgetShowcase";

export default function Demo() {
  return <AnimataVpnWidgetShowcase />;
}`,
  'animata-water-tracker': `import AnimataWaterTrackerShowcase from "@/components/ui/AnimataWaterTrackerShowcase";

export default function Demo() {
  return <AnimataWaterTrackerShowcase />;
}`,
  'animata-weather-card': `import AnimataWeatherCardShowcase from "@/components/ui/AnimataWeatherCardShowcase";

export default function Demo() {
  return <AnimataWeatherCardShowcase />;
}`,
  'animata-web-hooks-card': `import AnimataWebHooksCardShowcase from "@/components/ui/AnimataWebHooksCardShowcase";

export default function Demo() {
  return <AnimataWebHooksCardShowcase />;
}`,
  'animata-weekly-progress': `import AnimataWeeklyProgressShowcase from "@/components/ui/AnimataWeeklyProgressShowcase";

export default function Demo() {
  return <AnimataWeeklyProgressShowcase />;
}`,
  'animata-wide-card': `import AnimataWideCardShowcase from "@/components/ui/AnimataWideCardShowcase";

export default function Demo() {
  return <AnimataWideCardShowcase />;
}`,
  'animata-work-button': `import AnimataWorkButtonShowcase from "@/components/ui/AnimataWorkButtonShowcase";

export default function Demo() {
  return <AnimataWorkButtonShowcase />;
}`,
  'animata-zigzag': `import AnimataZigzagShowcase from "@/components/ui/AnimataZigzagShowcase";

export default function Demo() {
  return <AnimataZigzagShowcase />;
}`,
  'animata-zoom-image': `import AnimataZoomImageShowcase from "@/components/ui/AnimataZoomImageShowcase";

export default function Demo() {
  return <AnimataZoomImageShowcase />;
}`,
  'smooth-ai-orb-face': `import SmoothAiOrbFaceShowcase from "@/components/ui/SmoothAiOrbFaceShowcase";

export default function Demo() {
  return <SmoothAiOrbFaceShowcase />;
}`,
  'smooth-bar-chart': `import SmoothBarChartShowcase from "@/components/ui/SmoothBarChartShowcase";

export default function Demo() {
  return <SmoothBarChartShowcase />;
}`,
  'smooth-blood-field': `import SmoothBloodFieldShowcase from "@/components/ui/SmoothBloodFieldShowcase";

export default function Demo() {
  return <SmoothBloodFieldShowcase />;
}`,
  'smooth-blood-flow': `import SmoothBloodFlowShowcase from "@/components/ui/SmoothBloodFlowShowcase";

export default function Demo() {
  return <SmoothBloodFlowShowcase />;
}`,
  'smooth-blood-hold-button': `import SmoothBloodHoldButtonShowcase from "@/components/ui/SmoothBloodHoldButtonShowcase";

export default function Demo() {
  return <SmoothBloodHoldButtonShowcase />;
}`,
  'smooth-blood-progress': `import SmoothBloodProgressShowcase from "@/components/ui/SmoothBloodProgressShowcase";

export default function Demo() {
  return <SmoothBloodProgressShowcase />;
}`,
  'smooth-blood-splatter': `import SmoothBloodSplatterShowcase from "@/components/ui/SmoothBloodSplatterShowcase";

export default function Demo() {
  return <SmoothBloodSplatterShowcase />;
}`,
  'smooth-blood-transition': `import SmoothBloodTransitionShowcase from "@/components/ui/SmoothBloodTransitionShowcase";

export default function Demo() {
  return <SmoothBloodTransitionShowcase />;
}`,
  'smooth-blood-type': `import SmoothBloodTypeShowcase from "@/components/ui/SmoothBloodTypeShowcase";

export default function Demo() {
  return <SmoothBloodTypeShowcase />;
}`,
  'smooth-bow-slider': `import SmoothBowSliderShowcase from "@/components/ui/SmoothBowSliderShowcase";

export default function Demo() {
  return <SmoothBowSliderShowcase />;
}`,
  'smooth-caffeine-trace': `import SmoothCaffeineTraceShowcase from "@/components/ui/SmoothCaffeineTraceShowcase";

export default function Demo() {
  return <SmoothCaffeineTraceShowcase />;
}`,
  'smooth-card-swipe-deck': `import SmoothCardSwipeDeckShowcase from "@/components/ui/SmoothCardSwipeDeckShowcase";

export default function Demo() {
  return <SmoothCardSwipeDeckShowcase />;
}`,
  'smooth-ceramic-tide': `import SmoothCeramicTideShowcase from "@/components/ui/SmoothCeramicTideShowcase";

export default function Demo() {
  return <SmoothCeramicTideShowcase />;
}`,
  'smooth-certificate-stack': `import SmoothCertificateStackShowcase from "@/components/ui/SmoothCertificateStackShowcase";

export default function Demo() {
  return <SmoothCertificateStackShowcase />;
}`,
  'smooth-chart-dither-pattern': `import SmoothChartDitherPatternShowcase from "@/components/ui/SmoothChartDitherPatternShowcase";

export default function Demo() {
  return <SmoothChartDitherPatternShowcase />;
}`,
  'smooth-chart-shader-reveal': `import SmoothChartShaderRevealShowcase from "@/components/ui/SmoothChartShaderRevealShowcase";

export default function Demo() {
  return <SmoothChartShaderRevealShowcase />;
}`,
  'smooth-choropleth-chart': `import SmoothChoroplethChartShowcase from "@/components/ui/SmoothChoroplethChartShowcase";

export default function Demo() {
  return <SmoothChoroplethChartShowcase />;
}`,
  'smooth-chroma-blur-transition': `import SmoothChromaBlurTransitionShowcase from "@/components/ui/SmoothChromaBlurTransitionShowcase";

export default function Demo() {
  return <SmoothChromaBlurTransitionShowcase />;
}`,
  'smooth-chroma-vault': `import SmoothChromaVaultShowcase from "@/components/ui/SmoothChromaVaultShowcase";

export default function Demo() {
  return <SmoothChromaVaultShowcase />;
}`,
  'smooth-cinder-card': `import SmoothCinderCardShowcase from "@/components/ui/SmoothCinderCardShowcase";

export default function Demo() {
  return <SmoothCinderCardShowcase />;
}`,
  'smooth-cite-deck': `import SmoothCiteDeckShowcase from "@/components/ui/SmoothCiteDeckShowcase";

export default function Demo() {
  return <SmoothCiteDeckShowcase />;
}`,
  'smooth-clip-corners-button': `import SmoothClipCornersButtonShowcase from "@/components/ui/SmoothClipCornersButtonShowcase";

export default function Demo() {
  return <SmoothClipCornersButtonShowcase />;
}`,
  'smooth-cloth-drape': `import SmoothClothDrapeShowcase from "@/components/ui/SmoothClothDrapeShowcase";

export default function Demo() {
  return <SmoothClothDrapeShowcase />;
}`,
  'smooth-colour-window': `import SmoothColourWindowShowcase from "@/components/ui/SmoothColourWindowShowcase";

export default function Demo() {
  return <SmoothColourWindowShowcase />;
}`,
  'smooth-combobox': `import SmoothComboboxShowcase from "@/components/ui/SmoothComboboxShowcase";

export default function Demo() {
  return <SmoothComboboxShowcase />;
}`,
  'smooth-composed-chart': `import SmoothComposedChartShowcase from "@/components/ui/SmoothComposedChartShowcase";

export default function Demo() {
  return <SmoothComposedChartShowcase />;
}`,
  'smooth-contact-cursor': `import SmoothContactCursorShowcase from "@/components/ui/SmoothContactCursorShowcase";

export default function Demo() {
  return <SmoothContactCursorShowcase />;
}`,
  'smooth-contact-proof': `import SmoothContactProofShowcase from "@/components/ui/SmoothContactProofShowcase";

export default function Demo() {
  return <SmoothContactProofShowcase />;
}`,
  'smooth-content-skeleton': `import SmoothContentSkeletonShowcase from "@/components/ui/SmoothContentSkeletonShowcase";

export default function Demo() {
  return <SmoothContentSkeletonShowcase />;
}`,
  'smooth-contour-nav': `import SmoothContourNavShowcase from "@/components/ui/SmoothContourNavShowcase";

export default function Demo() {
  return <SmoothContourNavShowcase />;
}`,
  'smooth-corner-tabs': `import SmoothCornerTabsShowcase from "@/components/ui/SmoothCornerTabsShowcase";

export default function Demo() {
  return <SmoothCornerTabsShowcase />;
}`,
  'smooth-count-badge': `import SmoothCountBadgeShowcase from "@/components/ui/SmoothCountBadgeShowcase";

export default function Demo() {
  return <SmoothCountBadgeShowcase />;
}`,
  'smooth-country-picker': `import SmoothCountryPickerShowcase from "@/components/ui/SmoothCountryPickerShowcase";

export default function Demo() {
  return <SmoothCountryPickerShowcase />;
}`,
  'smooth-crystal-lettering': `import SmoothCrystalLetteringShowcase from "@/components/ui/SmoothCrystalLetteringShowcase";

export default function Demo() {
  return <SmoothCrystalLetteringShowcase />;
}`,
  'smooth-crystal-loupe': `import SmoothCrystalLoupeShowcase from "@/components/ui/SmoothCrystalLoupeShowcase";

export default function Demo() {
  return <SmoothCrystalLoupeShowcase />;
}`,
  'smooth-current-card': `import SmoothCurrentCardShowcase from "@/components/ui/SmoothCurrentCardShowcase";

export default function Demo() {
  return <SmoothCurrentCardShowcase />;
}`,
  'smooth-cursor-follow': `import SmoothCursorFollowShowcase from "@/components/ui/SmoothCursorFollowShowcase";

export default function Demo() {
  return <SmoothCursorFollowShowcase />;
}`,
  'smooth-cursor-image-trail': `import SmoothCursorImageTrailShowcase from "@/components/ui/SmoothCursorImageTrailShowcase";

export default function Demo() {
  return <SmoothCursorImageTrailShowcase />;
}`,
  'smooth-depth-parallax-words': `import SmoothDepthParallaxWordsShowcase from "@/components/ui/SmoothDepthParallaxWordsShowcase";

export default function Demo() {
  return <SmoothDepthParallaxWordsShowcase />;
}`,
  'smooth-digit-roll': `import SmoothDigitRollShowcase from "@/components/ui/SmoothDigitRollShowcase";

export default function Demo() {
  return <SmoothDigitRollShowcase />;
}`,
  'smooth-dimension-frame': `import SmoothDimensionFrameShowcase from "@/components/ui/SmoothDimensionFrameShowcase";

export default function Demo() {
  return <SmoothDimensionFrameShowcase />;
}`,
  'smooth-dither-image': `import SmoothDitherImageShowcase from "@/components/ui/SmoothDitherImageShowcase";

export default function Demo() {
  return <SmoothDitherImageShowcase />;
}`,
  'smooth-dock-ledger': `import SmoothDockLedgerShowcase from "@/components/ui/SmoothDockLedgerShowcase";

export default function Demo() {
  return <SmoothDockLedgerShowcase />;
}`,
  'smooth-dot-current': `import SmoothDotCurrentShowcase from "@/components/ui/SmoothDotCurrentShowcase";

export default function Demo() {
  return <SmoothDotCurrentShowcase />;
}`,
  'smooth-dot-morph-button': `import SmoothDotMorphButtonShowcase from "@/components/ui/SmoothDotMorphButtonShowcase";

export default function Demo() {
  return <SmoothDotMorphButtonShowcase />;
}`,
  'smooth-download-fold': `import SmoothDownloadFoldShowcase from "@/components/ui/SmoothDownloadFoldShowcase";

export default function Demo() {
  return <SmoothDownloadFoldShowcase />;
}`,
  'smooth-drawing-cursor': `import SmoothDrawingCursorShowcase from "@/components/ui/SmoothDrawingCursorShowcase";

export default function Demo() {
  return <SmoothDrawingCursorShowcase />;
}`,
  'smooth-drift-pool': `import SmoothDriftPoolShowcase from "@/components/ui/SmoothDriftPoolShowcase";

export default function Demo() {
  return <SmoothDriftPoolShowcase />;
}`,
  'smooth-dust-away': `import SmoothDustAwayShowcase from "@/components/ui/SmoothDustAwayShowcase";

export default function Demo() {
  return <SmoothDustAwayShowcase />;
}`,
  'smooth-echo-basin': `import SmoothEchoBasinShowcase from "@/components/ui/SmoothEchoBasinShowcase";

export default function Demo() {
  return <SmoothEchoBasinShowcase />;
}`,
  'smooth-echo-rings': `import SmoothEchoRingsShowcase from "@/components/ui/SmoothEchoRingsShowcase";

export default function Demo() {
  return <SmoothEchoRingsShowcase />;
}`,
  'smooth-element-flow': `import SmoothElementFlowShowcase from "@/components/ui/SmoothElementFlowShowcase";

export default function Demo() {
  return <SmoothElementFlowShowcase />;
}`,
  'smooth-ember-coast': `import SmoothEmberCoastShowcase from "@/components/ui/SmoothEmberCoastShowcase";

export default function Demo() {
  return <SmoothEmberCoastShowcase />;
}`,
  'smooth-ember-wave': `import SmoothEmberWaveShowcase from "@/components/ui/SmoothEmberWaveShowcase";

export default function Demo() {
  return <SmoothEmberWaveShowcase />;
}`,
  'smooth-emboss-surface': `import SmoothEmbossSurfaceShowcase from "@/components/ui/SmoothEmbossSurfaceShowcase";

export default function Demo() {
  return <SmoothEmbossSurfaceShowcase />;
}`,
  'smooth-funnel-chart': `import SmoothFunnelChartShowcase from "@/components/ui/SmoothFunnelChartShowcase";

export default function Demo() {
  return <SmoothFunnelChartShowcase />;
}`,
  'smooth-gantt-chart': `import SmoothGanttChartShowcase from "@/components/ui/SmoothGanttChartShowcase";

export default function Demo() {
  return <SmoothGanttChartShowcase />;
}`,
  'smooth-gauge': `import SmoothGaugeShowcase from "@/components/ui/SmoothGaugeShowcase";

export default function Demo() {
  return <SmoothGaugeShowcase />;
}`,
  'smooth-gel-type': `import SmoothGelTypeShowcase from "@/components/ui/SmoothGelTypeShowcase";

export default function Demo() {
  return <SmoothGelTypeShowcase />;
}`,
  'smooth-github-stars-animation': `import SmoothGithubStarsAnimationShowcase from "@/components/ui/SmoothGithubStarsAnimationShowcase";

export default function Demo() {
  return <SmoothGithubStarsAnimationShowcase />;
}`,
  'smooth-glass-card': `import SmoothGlassCardShowcase from "@/components/ui/SmoothGlassCardShowcase";

export default function Demo() {
  return <SmoothGlassCardShowcase />;
}`,
  'smooth-glow-hover-card': `import SmoothGlowHoverCardShowcase from "@/components/ui/SmoothGlowHoverCardShowcase";

export default function Demo() {
  return <SmoothGlowHoverCardShowcase />;
}`,
  'smooth-glyph-bloom': `import SmoothGlyphBloomShowcase from "@/components/ui/SmoothGlyphBloomShowcase";

export default function Demo() {
  return <SmoothGlyphBloomShowcase />;
}`,
  'smooth-gooey-filter': `import SmoothGooeyFilterShowcase from "@/components/ui/SmoothGooeyFilterShowcase";

export default function Demo() {
  return <SmoothGooeyFilterShowcase />;
}`,
  'smooth-gooey-popover': `import SmoothGooeyPopoverShowcase from "@/components/ui/SmoothGooeyPopoverShowcase";

export default function Demo() {
  return <SmoothGooeyPopoverShowcase />;
}`,
  'smooth-gravity-letters': `import SmoothGravityLettersShowcase from "@/components/ui/SmoothGravityLettersShowcase";

export default function Demo() {
  return <SmoothGravityLettersShowcase />;
}`,
  'smooth-gravity-stars': `import SmoothGravityStarsShowcase from "@/components/ui/SmoothGravityStarsShowcase";

export default function Demo() {
  return <SmoothGravityStarsShowcase />;
}`,
  'smooth-grid-loader': `import SmoothGridLoaderShowcase from "@/components/ui/SmoothGridLoaderShowcase";

export default function Demo() {
  return <SmoothGridLoaderShowcase />;
}`,
  'smooth-halftone-upload': `import SmoothHalftoneUploadShowcase from "@/components/ui/SmoothHalftoneUploadShowcase";

export default function Demo() {
  return <SmoothHalftoneUploadShowcase />;
}`,
  'smooth-heatmap-chart': `import SmoothHeatmapChartShowcase from "@/components/ui/SmoothHeatmapChartShowcase";

export default function Demo() {
  return <SmoothHeatmapChartShowcase />;
}`,
  'smooth-helpful-pulse': `import SmoothHelpfulPulseShowcase from "@/components/ui/SmoothHelpfulPulseShowcase";

export default function Demo() {
  return <SmoothHelpfulPulseShowcase />;
}`,
  'smooth-hinged-photo': `import SmoothHingedPhotoShowcase from "@/components/ui/SmoothHingedPhotoShowcase";

export default function Demo() {
  return <SmoothHingedPhotoShowcase />;
}`,
  'smooth-hold-ring-button': `import SmoothHoldRingButtonShowcase from "@/components/ui/SmoothHoldRingButtonShowcase";

export default function Demo() {
  return <SmoothHoldRingButtonShowcase />;
}`,
  'smooth-holographic-foil': `import SmoothHolographicFoilShowcase from "@/components/ui/SmoothHolographicFoilShowcase";

export default function Demo() {
  return <SmoothHolographicFoilShowcase />;
}`,
  'smooth-hover-expand': `import SmoothHoverExpandShowcase from "@/components/ui/SmoothHoverExpandShowcase";

export default function Demo() {
  return <SmoothHoverExpandShowcase />;
}`,
  'smooth-hover-image-list': `import SmoothHoverImageListShowcase from "@/components/ui/SmoothHoverImageListShowcase";

export default function Demo() {
  return <SmoothHoverImageListShowcase />;
}`,
  'smooth-image-generation-panel': `import SmoothImageGenerationPanelShowcase from "@/components/ui/SmoothImageGenerationPanelShowcase";

export default function Demo() {
  return <SmoothImageGenerationPanelShowcase />;
}`,
  'smooth-image-metadata-preview': `import SmoothImageMetadataPreviewShowcase from "@/components/ui/SmoothImageMetadataPreviewShowcase";

export default function Demo() {
  return <SmoothImageMetadataPreviewShowcase />;
}`,
  'smooth-ink-filters': `import SmoothInkFiltersShowcase from "@/components/ui/SmoothInkFiltersShowcase";

export default function Demo() {
  return <SmoothInkFiltersShowcase />;
}`,
  'smooth-ink-invert-cursor': `import SmoothInkInvertCursorShowcase from "@/components/ui/SmoothInkInvertCursorShowcase";

export default function Demo() {
  return <SmoothInkInvertCursorShowcase />;
}`,
  'smooth-ink-studio': `import SmoothInkStudioShowcase from "@/components/ui/SmoothInkStudioShowcase";

export default function Demo() {
  return <SmoothInkStudioShowcase />;
}`,
  'smooth-inline-testimonials': `import SmoothInlineTestimonialsShowcase from "@/components/ui/SmoothInlineTestimonialsShowcase";

export default function Demo() {
  return <SmoothInlineTestimonialsShowcase />;
}`,
  'smooth-interactive-image-selector': `import SmoothInteractiveImageSelectorShowcase from "@/components/ui/SmoothInteractiveImageSelectorShowcase";

export default function Demo() {
  return <SmoothInteractiveImageSelectorShowcase />;
}`,
  'smooth-interface-sounds': `import SmoothInterfaceSoundsShowcase from "@/components/ui/SmoothInterfaceSoundsShowcase";

export default function Demo() {
  return <SmoothInterfaceSoundsShowcase />;
}`,
  'smooth-invoice-pleat': `import SmoothInvoicePleatShowcase from "@/components/ui/SmoothInvoicePleatShowcase";

export default function Demo() {
  return <SmoothInvoicePleatShowcase />;
}`,
  'smooth-ion-tunnel': `import SmoothIonTunnelShowcase from "@/components/ui/SmoothIonTunnelShowcase";

export default function Demo() {
  return <SmoothIonTunnelShowcase />;
}`,
  'smooth-iris-folds': `import SmoothIrisFoldsShowcase from "@/components/ui/SmoothIrisFoldsShowcase";

export default function Demo() {
  return <SmoothIrisFoldsShowcase />;
}`,
  'smooth-jade-core': `import SmoothJadeCoreShowcase from "@/components/ui/SmoothJadeCoreShowcase";

export default function Demo() {
  return <SmoothJadeCoreShowcase />;
}`,
  'smooth-job-listing-component': `import SmoothJobListingComponentShowcase from "@/components/ui/SmoothJobListingComponentShowcase";

export default function Demo() {
  return <SmoothJobListingComponentShowcase />;
}`,
  'smooth-kbd': `import SmoothKbdShowcase from "@/components/ui/SmoothKbdShowcase";

export default function Demo() {
  return <SmoothKbdShowcase />;
}`,
  'smooth-kinetic-center-build': `import SmoothKineticCenterBuildShowcase from "@/components/ui/SmoothKineticCenterBuildShowcase";

export default function Demo() {
  return <SmoothKineticCenterBuildShowcase />;
}`,
  'smooth-kinetic-echo': `import SmoothKineticEchoShowcase from "@/components/ui/SmoothKineticEchoShowcase";

export default function Demo() {
  return <SmoothKineticEchoShowcase />;
}`,
  'smooth-kinetic-type-scroll': `import SmoothKineticTypeScrollShowcase from "@/components/ui/SmoothKineticTypeScrollShowcase";

export default function Demo() {
  return <SmoothKineticTypeScrollShowcase />;
}`,
  'smooth-lagoon-floor': `import SmoothLagoonFloorShowcase from "@/components/ui/SmoothLagoonFloorShowcase";

export default function Demo() {
  return <SmoothLagoonFloorShowcase />;
}`,
  'smooth-latch-key': `import SmoothLatchKeyShowcase from "@/components/ui/SmoothLatchKeyShowcase";

export default function Demo() {
  return <SmoothLatchKeyShowcase />;
}`,
  'smooth-lens-archive': `import SmoothLensArchiveShowcase from "@/components/ui/SmoothLensArchiveShowcase";

export default function Demo() {
  return <SmoothLensArchiveShowcase />;
}`,
  'smooth-lens-line': `import SmoothLensLineShowcase from "@/components/ui/SmoothLensLineShowcase";

export default function Demo() {
  return <SmoothLensLineShowcase />;
}`,
  'smooth-lenticular-print': `import SmoothLenticularPrintShowcase from "@/components/ui/SmoothLenticularPrintShowcase";

export default function Demo() {
  return <SmoothLenticularPrintShowcase />;
}`,
  'smooth-letter-silt': `import SmoothLetterSiltShowcase from "@/components/ui/SmoothLetterSiltShowcase";

export default function Demo() {
  return <SmoothLetterSiltShowcase />;
}`,
  'smooth-line-by-line-slide': `import SmoothLineByLineSlideShowcase from "@/components/ui/SmoothLineByLineSlideShowcase";

export default function Demo() {
  return <SmoothLineByLineSlideShowcase />;
}`,
  'smooth-line-chart': `import SmoothLineChartShowcase from "@/components/ui/SmoothLineChartShowcase";

export default function Demo() {
  return <SmoothLineChartShowcase />;
}`,
  'smooth-linked-columns': `import SmoothLinkedColumnsShowcase from "@/components/ui/SmoothLinkedColumnsShowcase";

export default function Demo() {
  return <SmoothLinkedColumnsShowcase />;
}`,
  'smooth-liquid-cluster': `import SmoothLiquidClusterShowcase from "@/components/ui/SmoothLiquidClusterShowcase";

export default function Demo() {
  return <SmoothLiquidClusterShowcase />;
}`,
  'smooth-liquid-grip': `import SmoothLiquidGripShowcase from "@/components/ui/SmoothLiquidGripShowcase";

export default function Demo() {
  return <SmoothLiquidGripShowcase />;
}`,
  'smooth-liquid-metal': `import SmoothLiquidMetalShowcase from "@/components/ui/SmoothLiquidMetalShowcase";

export default function Demo() {
  return <SmoothLiquidMetalShowcase />;
}`,
  'smooth-live-line-chart': `import SmoothLiveLineChartShowcase from "@/components/ui/SmoothLiveLineChartShowcase";

export default function Demo() {
  return <SmoothLiveLineChartShowcase />;
}`,
  'smooth-loupe-caption': `import SmoothLoupeCaptionShowcase from "@/components/ui/SmoothLoupeCaptionShowcase";

export default function Demo() {
  return <SmoothLoupeCaptionShowcase />;
}`,
  'smooth-lunar-transit': `import SmoothLunarTransitShowcase from "@/components/ui/SmoothLunarTransitShowcase";

export default function Demo() {
  return <SmoothLunarTransitShowcase />;
}`,
  'smooth-mac-terminal': `import SmoothMacTerminalShowcase from "@/components/ui/SmoothMacTerminalShowcase";

export default function Demo() {
  return <SmoothMacTerminalShowcase />;
}`,
  'smooth-magnetic-field': `import SmoothMagneticFieldShowcase from "@/components/ui/SmoothMagneticFieldShowcase";

export default function Demo() {
  return <SmoothMagneticFieldShowcase />;
}`,
  'smooth-mail-pocket': `import SmoothMailPocketShowcase from "@/components/ui/SmoothMailPocketShowcase";

export default function Demo() {
  return <SmoothMailPocketShowcase />;
}`,
  'smooth-marker-swipe': `import SmoothMarkerSwipeShowcase from "@/components/ui/SmoothMarkerSwipeShowcase";

export default function Demo() {
  return <SmoothMarkerSwipeShowcase />;
}`,
  'smooth-mask-reveal-up': `import SmoothMaskRevealUpShowcase from "@/components/ui/SmoothMaskRevealUpShowcase";

export default function Demo() {
  return <SmoothMaskRevealUpShowcase />;
}`,
  'smooth-meadow-type': `import SmoothMeadowTypeShowcase from "@/components/ui/SmoothMeadowTypeShowcase";

export default function Demo() {
  return <SmoothMeadowTypeShowcase />;
}`,
  'smooth-measure-lens': `import SmoothMeasureLensShowcase from "@/components/ui/SmoothMeasureLensShowcase";

export default function Demo() {
  return <SmoothMeasureLensShowcase />;
}`,
  'smooth-mercury-knot': `import SmoothMercuryKnotShowcase from "@/components/ui/SmoothMercuryKnotShowcase";

export default function Demo() {
  return <SmoothMercuryKnotShowcase />;
}`,
  'smooth-micro-scale-fade': `import SmoothMicroScaleFadeShowcase from "@/components/ui/SmoothMicroScaleFadeShowcase";

export default function Demo() {
  return <SmoothMicroScaleFadeShowcase />;
}`,
  'smooth-mist-pines': `import SmoothMistPinesShowcase from "@/components/ui/SmoothMistPinesShowcase";

export default function Demo() {
  return <SmoothMistPinesShowcase />;
}`,
  'smooth-mixing-rail': `import SmoothMixingRailShowcase from "@/components/ui/SmoothMixingRailShowcase";

export default function Demo() {
  return <SmoothMixingRailShowcase />;
}`,
  'smooth-morph-icon': `import SmoothMorphIconShowcase from "@/components/ui/SmoothMorphIconShowcase";

export default function Demo() {
  return <SmoothMorphIconShowcase />;
}`,
  'smooth-morph-toggle': `import SmoothMorphToggleShowcase from "@/components/ui/SmoothMorphToggleShowcase";

export default function Demo() {
  return <SmoothMorphToggleShowcase />;
}`,
  'smooth-motion-loader': `import SmoothMotionLoaderShowcase from "@/components/ui/SmoothMotionLoaderShowcase";

export default function Demo() {
  return <SmoothMotionLoaderShowcase />;
}`,
  'smooth-motion-switch': `import SmoothMotionSwitchShowcase from "@/components/ui/SmoothMotionSwitchShowcase";

export default function Demo() {
  return <SmoothMotionSwitchShowcase />;
}`,
  'smooth-music-toggle': `import SmoothMusicToggleShowcase from "@/components/ui/SmoothMusicToggleShowcase";

export default function Demo() {
  return <SmoothMusicToggleShowcase />;
}`,
  'smooth-notched-option': `import SmoothNotchedOptionShowcase from "@/components/ui/SmoothNotchedOptionShowcase";

export default function Demo() {
  return <SmoothNotchedOptionShowcase />;
}`,
  'smooth-number-flow': `import SmoothNumberFlowShowcase from "@/components/ui/SmoothNumberFlowShowcase";

export default function Demo() {
  return <SmoothNumberFlowShowcase />;
}`,
  'smooth-orb': `import SmoothOrbShowcase from "@/components/ui/SmoothOrbShowcase";

export default function Demo() {
  return <SmoothOrbShowcase />;
}`,
  'smooth-orbit-type-cursor': `import SmoothOrbitTypeCursorShowcase from "@/components/ui/SmoothOrbitTypeCursorShowcase";

export default function Demo() {
  return <SmoothOrbitTypeCursorShowcase />;
}`,
  'smooth-orbital-image-wheel': `import SmoothOrbitalImageWheelShowcase from "@/components/ui/SmoothOrbitalImageWheelShowcase";

export default function Demo() {
  return <SmoothOrbitalImageWheelShowcase />;
}`,
  'smooth-orbital-prints': `import SmoothOrbitalPrintsShowcase from "@/components/ui/SmoothOrbitalPrintsShowcase";

export default function Demo() {
  return <SmoothOrbitalPrintsShowcase />;
}`,
  'smooth-organic-merge-transition': `import SmoothOrganicMergeTransitionShowcase from "@/components/ui/SmoothOrganicMergeTransitionShowcase";

export default function Demo() {
  return <SmoothOrganicMergeTransitionShowcase />;
}`,
  'smooth-otp-slots': `import SmoothOtpSlotsShowcase from "@/components/ui/SmoothOtpSlotsShowcase";

export default function Demo() {
  return <SmoothOtpSlotsShowcase />;
}`,
  'smooth-page-preloader': `import SmoothPagePreloaderShowcase from "@/components/ui/SmoothPagePreloaderShowcase";

export default function Demo() {
  return <SmoothPagePreloaderShowcase />;
}`,
  'smooth-paper-fan': `import SmoothPaperFanShowcase from "@/components/ui/SmoothPaperFanShowcase";

export default function Demo() {
  return <SmoothPaperFanShowcase />;
}`,
  'smooth-paper-fans': `import SmoothPaperFansShowcase from "@/components/ui/SmoothPaperFansShowcase";

export default function Demo() {
  return <SmoothPaperFansShowcase />;
}`,
  'smooth-paper-toss': `import SmoothPaperTossShowcase from "@/components/ui/SmoothPaperTossShowcase";

export default function Demo() {
  return <SmoothPaperTossShowcase />;
}`,
  'smooth-parallax-layers': `import SmoothParallaxLayersShowcase from "@/components/ui/SmoothParallaxLayersShowcase";

export default function Demo() {
  return <SmoothParallaxLayersShowcase />;
}`,
  'smooth-parcel-stack': `import SmoothParcelStackShowcase from "@/components/ui/SmoothParcelStackShowcase";

export default function Demo() {
  return <SmoothParcelStackShowcase />;
}`,
  'smooth-particle-atlas': `import SmoothParticleAtlasShowcase from "@/components/ui/SmoothParticleAtlasShowcase";

export default function Demo() {
  return <SmoothParticleAtlasShowcase />;
}`,
  'smooth-particle-line': `import SmoothParticleLineShowcase from "@/components/ui/SmoothParticleLineShowcase";

export default function Demo() {
  return <SmoothParticleLineShowcase />;
}`,
  'smooth-peak-halo': `import SmoothPeakHaloShowcase from "@/components/ui/SmoothPeakHaloShowcase";

export default function Demo() {
  return <SmoothPeakHaloShowcase />;
}`,
  'smooth-pearl-press': `import SmoothPearlPressShowcase from "@/components/ui/SmoothPearlPressShowcase";

export default function Demo() {
  return <SmoothPearlPressShowcase />;
}`,
  'smooth-peelable-sticker': `import SmoothPeelableStickerShowcase from "@/components/ui/SmoothPeelableStickerShowcase";

export default function Demo() {
  return <SmoothPeelableStickerShowcase />;
}`,
  'smooth-pendulum-badge': `import SmoothPendulumBadgeShowcase from "@/components/ui/SmoothPendulumBadgeShowcase";

export default function Demo() {
  return <SmoothPendulumBadgeShowcase />;
}`,
  'smooth-per-character-rise': `import SmoothPerCharacterRiseShowcase from "@/components/ui/SmoothPerCharacterRiseShowcase";

export default function Demo() {
  return <SmoothPerCharacterRiseShowcase />;
}`,
  'smooth-per-word-crossfade': `import SmoothPerWordCrossfadeShowcase from "@/components/ui/SmoothPerWordCrossfadeShowcase";

export default function Demo() {
  return <SmoothPerWordCrossfadeShowcase />;
}`,
  'smooth-perforated-pass': `import SmoothPerforatedPassShowcase from "@/components/ui/SmoothPerforatedPassShowcase";

export default function Demo() {
  return <SmoothPerforatedPassShowcase />;
}`,
  'smooth-perspective-text-3d': `import SmoothPerspectiveText3dShowcase from "@/components/ui/SmoothPerspectiveText3dShowcase";

export default function Demo() {
  return <SmoothPerspectiveText3dShowcase />;
}`,
  'smooth-phase-ledger': `import SmoothPhaseLedgerShowcase from "@/components/ui/SmoothPhaseLedgerShowcase";

export default function Demo() {
  return <SmoothPhaseLedgerShowcase />;
}`,
  'smooth-photo-reflow': `import SmoothPhotoReflowShowcase from "@/components/ui/SmoothPhotoReflowShowcase";

export default function Demo() {
  return <SmoothPhotoReflowShowcase />;
}`,
  'smooth-photo-stack': `import SmoothPhotoStackShowcase from "@/components/ui/SmoothPhotoStackShowcase";

export default function Demo() {
  return <SmoothPhotoStackShowcase />;
}`,
  'smooth-phototab': `import SmoothPhototabShowcase from "@/components/ui/SmoothPhototabShowcase";

export default function Demo() {
  return <SmoothPhototabShowcase />;
}`,
  'smooth-pie-chart': `import SmoothPieChartShowcase from "@/components/ui/SmoothPieChartShowcase";

export default function Demo() {
  return <SmoothPieChartShowcase />;
}`,
  'smooth-pin-gallery': `import SmoothPinGalleryShowcase from "@/components/ui/SmoothPinGalleryShowcase";

export default function Demo() {
  return <SmoothPinGalleryShowcase />;
}`,
  'smooth-pinned-list': `import SmoothPinnedListShowcase from "@/components/ui/SmoothPinnedListShowcase";

export default function Demo() {
  return <SmoothPinnedListShowcase />;
}`,
  'smooth-pixel-brush-canvas': `import SmoothPixelBrushCanvasShowcase from "@/components/ui/SmoothPixelBrushCanvasShowcase";

export default function Demo() {
  return <SmoothPixelBrushCanvasShowcase />;
}`,
  'smooth-pixel-cascade': `import SmoothPixelCascadeShowcase from "@/components/ui/SmoothPixelCascadeShowcase";

export default function Demo() {
  return <SmoothPixelCascadeShowcase />;
}`,
  'smooth-pixel-delta': `import SmoothPixelDeltaShowcase from "@/components/ui/SmoothPixelDeltaShowcase";

export default function Demo() {
  return <SmoothPixelDeltaShowcase />;
}`,
  'smooth-pixel-flow-field': `import SmoothPixelFlowFieldShowcase from "@/components/ui/SmoothPixelFlowFieldShowcase";

export default function Demo() {
  return <SmoothPixelFlowFieldShowcase />;
}`,
  'smooth-pixel-loupe': `import SmoothPixelLoupeShowcase from "@/components/ui/SmoothPixelLoupeShowcase";

export default function Demo() {
  return <SmoothPixelLoupeShowcase />;
}`,
  'smooth-pocket-cards': `import SmoothPocketCardsShowcase from "@/components/ui/SmoothPocketCardsShowcase";

export default function Demo() {
  return <SmoothPocketCardsShowcase />;
}`,
  'smooth-polar-chart': `import SmoothPolarChartShowcase from "@/components/ui/SmoothPolarChartShowcase";

export default function Demo() {
  return <SmoothPolarChartShowcase />;
}`,
  'smooth-porcelain-hills': `import SmoothPorcelainHillsShowcase from "@/components/ui/SmoothPorcelainHillsShowcase";

export default function Demo() {
  return <SmoothPorcelainHillsShowcase />;
}`,
  'smooth-power-off-slide': `import SmoothPowerOffSlideShowcase from "@/components/ui/SmoothPowerOffSlideShowcase";

export default function Demo() {
  return <SmoothPowerOffSlideShowcase />;
}`,
  'smooth-preview-trail': `import SmoothPreviewTrailShowcase from "@/components/ui/SmoothPreviewTrailShowcase";

export default function Demo() {
  return <SmoothPreviewTrailShowcase />;
}`,
  'smooth-price-flow': `import SmoothPriceFlowShowcase from "@/components/ui/SmoothPriceFlowShowcase";

export default function Demo() {
  return <SmoothPriceFlowShowcase />;
}`,
  'smooth-print-drum': `import SmoothPrintDrumShowcase from "@/components/ui/SmoothPrintDrumShowcase";

export default function Demo() {
  return <SmoothPrintDrumShowcase />;
}`,
  'smooth-print-stack': `import SmoothPrintStackShowcase from "@/components/ui/SmoothPrintStackShowcase";

export default function Demo() {
  return <SmoothPrintStackShowcase />;
}`,
  'smooth-prism-beam': `import SmoothPrismBeamShowcase from "@/components/ui/SmoothPrismBeamShowcase";

export default function Demo() {
  return <SmoothPrismBeamShowcase />;
}`,
  'smooth-prism-cursor': `import SmoothPrismCursorShowcase from "@/components/ui/SmoothPrismCursorShowcase";

export default function Demo() {
  return <SmoothPrismCursorShowcase />;
}`,
  'smooth-prism-index': `import SmoothPrismIndexShowcase from "@/components/ui/SmoothPrismIndexShowcase";

export default function Demo() {
  return <SmoothPrismIndexShowcase />;
}`,
  'smooth-prism-mosaic': `import SmoothPrismMosaicShowcase from "@/components/ui/SmoothPrismMosaicShowcase";

export default function Demo() {
  return <SmoothPrismMosaicShowcase />;
}`,
  'smooth-prism-reel': `import SmoothPrismReelShowcase from "@/components/ui/SmoothPrismReelShowcase";

export default function Demo() {
  return <SmoothPrismReelShowcase />;
}`,
  'smooth-prism-sweep-transition': `import SmoothPrismSweepTransitionShowcase from "@/components/ui/SmoothPrismSweepTransitionShowcase";

export default function Demo() {
  return <SmoothPrismSweepTransitionShowcase />;
}`,
  'smooth-product-card': `import SmoothProductCardShowcase from "@/components/ui/SmoothProductCardShowcase";

export default function Demo() {
  return <SmoothProductCardShowcase />;
}`,
  'smooth-profit-loss-line': `import SmoothProfitLossLineShowcase from "@/components/ui/SmoothProfitLossLineShowcase";

export default function Demo() {
  return <SmoothProfitLossLineShowcase />;
}`,
  'smooth-proof-cursor': `import SmoothProofCursorShowcase from "@/components/ui/SmoothProofCursorShowcase";

export default function Demo() {
  return <SmoothProofCursorShowcase />;
}`,
  'smooth-pulse-seed': `import SmoothPulseSeedShowcase from "@/components/ui/SmoothPulseSeedShowcase";

export default function Demo() {
  return <SmoothPulseSeedShowcase />;
}`,
  'smooth-radar-chart': `import SmoothRadarChartShowcase from "@/components/ui/SmoothRadarChartShowcase";

export default function Demo() {
  return <SmoothRadarChartShowcase />;
}`,
  'smooth-radar-terrain': `import SmoothRadarTerrainShowcase from "@/components/ui/SmoothRadarTerrainShowcase";

export default function Demo() {
  return <SmoothRadarTerrainShowcase />;
}`,
  'smooth-radial-chart': `import SmoothRadialChartShowcase from "@/components/ui/SmoothRadialChartShowcase";

export default function Demo() {
  return <SmoothRadialChartShowcase />;
}`,
  'smooth-radial-circles-transition': `import SmoothRadialCirclesTransitionShowcase from "@/components/ui/SmoothRadialCirclesTransitionShowcase";

export default function Demo() {
  return <SmoothRadialCirclesTransitionShowcase />;
}`,
  'smooth-rail-drawer': `import SmoothRailDrawerShowcase from "@/components/ui/SmoothRailDrawerShowcase";

export default function Demo() {
  return <SmoothRailDrawerShowcase />;
}`,
  'smooth-rain-cursor': `import SmoothRainCursorShowcase from "@/components/ui/SmoothRainCursorShowcase";

export default function Demo() {
  return <SmoothRainCursorShowcase />;
}`,
  'smooth-ransom-note': `import SmoothRansomNoteShowcase from "@/components/ui/SmoothRansomNoteShowcase";

export default function Demo() {
  return <SmoothRansomNoteShowcase />;
}`,
  'smooth-raster-swell': `import SmoothRasterSwellShowcase from "@/components/ui/SmoothRasterSwellShowcase";

export default function Demo() {
  return <SmoothRasterSwellShowcase />;
}`,
  'smooth-ratio-frame': `import SmoothRatioFrameShowcase from "@/components/ui/SmoothRatioFrameShowcase";

export default function Demo() {
  return <SmoothRatioFrameShowcase />;
}`,
  'smooth-reaction-picker': `import SmoothReactionPickerShowcase from "@/components/ui/SmoothReactionPickerShowcase";

export default function Demo() {
  return <SmoothReactionPickerShowcase />;
}`,
  'smooth-receipt-lift': `import SmoothReceiptLiftShowcase from "@/components/ui/SmoothReceiptLiftShowcase";

export default function Demo() {
  return <SmoothReceiptLiftShowcase />;
}`,
  'smooth-reed-cursor': `import SmoothReedCursorShowcase from "@/components/ui/SmoothReedCursorShowcase";

export default function Demo() {
  return <SmoothReedCursorShowcase />;
}`,
  'smooth-refracted-compare': `import SmoothRefractedCompareShowcase from "@/components/ui/SmoothRefractedCompareShowcase";

export default function Demo() {
  return <SmoothRefractedCompareShowcase />;
}`,
  'smooth-refraction-controls': `import SmoothRefractionControlsShowcase from "@/components/ui/SmoothRefractionControlsShowcase";

export default function Demo() {
  return <SmoothRefractionControlsShowcase />;
}`,
  'smooth-relay-code': `import SmoothRelayCodeShowcase from "@/components/ui/SmoothRelayCodeShowcase";

export default function Demo() {
  return <SmoothRelayCodeShowcase />;
}`,
  'smooth-responsive-combobox': `import SmoothResponsiveComboboxShowcase from "@/components/ui/SmoothResponsiveComboboxShowcase";

export default function Demo() {
  return <SmoothResponsiveComboboxShowcase />;
}`,
  'smooth-reveal-text': `import SmoothRevealTextShowcase from "@/components/ui/SmoothRevealTextShowcase";

export default function Demo() {
  return <SmoothRevealTextShowcase />;
}`,
  'smooth-reviews-carousel': `import SmoothReviewsCarouselShowcase from "@/components/ui/SmoothReviewsCarouselShowcase";

export default function Demo() {
  return <SmoothReviewsCarouselShowcase />;
}`,
  'smooth-rich-popover': `import SmoothRichPopoverShowcase from "@/components/ui/SmoothRichPopoverShowcase";

export default function Demo() {
  return <SmoothRichPopoverShowcase />;
}`,
  'smooth-rime-pane': `import SmoothRimePaneShowcase from "@/components/ui/SmoothRimePaneShowcase";

export default function Demo() {
  return <SmoothRimePaneShowcase />;
}`,
  'smooth-ripple-mark': `import SmoothRippleMarkShowcase from "@/components/ui/SmoothRippleMarkShowcase";

export default function Demo() {
  return <SmoothRippleMarkShowcase />;
}`,
  'smooth-ripple-mesh': `import SmoothRippleMeshShowcase from "@/components/ui/SmoothRippleMeshShowcase";

export default function Demo() {
  return <SmoothRippleMeshShowcase />;
}`,
  'smooth-rocker-switch': `import SmoothRockerSwitchShowcase from "@/components/ui/SmoothRockerSwitchShowcase";

export default function Demo() {
  return <SmoothRockerSwitchShowcase />;
}`,
  'smooth-rolling-text': `import SmoothRollingTextShowcase from "@/components/ui/SmoothRollingTextShowcase";

export default function Demo() {
  return <SmoothRollingTextShowcase />;
}`,
  'smooth-route-matrix': `import SmoothRouteMatrixShowcase from "@/components/ui/SmoothRouteMatrixShowcase";

export default function Demo() {
  return <SmoothRouteMatrixShowcase />;
}`,
  'smooth-sankey-chart': `import SmoothSankeyChartShowcase from "@/components/ui/SmoothSankeyChartShowcase";

export default function Demo() {
  return <SmoothSankeyChartShowcase />;
}`,
  'smooth-scale-down-fade': `import SmoothScaleDownFadeShowcase from "@/components/ui/SmoothScaleDownFadeShowcase";

export default function Demo() {
  return <SmoothScaleDownFadeShowcase />;
}`,
  'smooth-scatter-chart': `import SmoothScatterChartShowcase from "@/components/ui/SmoothScatterChartShowcase";

export default function Demo() {
  return <SmoothScatterChartShowcase />;
}`,
  'smooth-scramble-hover': `import SmoothScrambleHoverShowcase from "@/components/ui/SmoothScrambleHoverShowcase";

export default function Demo() {
  return <SmoothScrambleHoverShowcase />;
}`,
  'smooth-scroll-image-reveal': `import SmoothScrollImageRevealShowcase from "@/components/ui/SmoothScrollImageRevealShowcase";

export default function Demo() {
  return <SmoothScrollImageRevealShowcase />;
}`,
  'smooth-scroll-progress': `import SmoothScrollProgressShowcase from "@/components/ui/SmoothScrollProgressShowcase";

export default function Demo() {
  return <SmoothScrollProgressShowcase />;
}`,
  'smooth-scroll-reveal-paragraph': `import SmoothScrollRevealParagraphShowcase from "@/components/ui/SmoothScrollRevealParagraphShowcase";

export default function Demo() {
  return <SmoothScrollRevealParagraphShowcase />;
}`,
  'smooth-scrollable-card-stack': `import SmoothScrollableCardStackShowcase from "@/components/ui/SmoothScrollableCardStackShowcase";

export default function Demo() {
  return <SmoothScrollableCardStackShowcase />;
}`,
  'smooth-scrub-value': `import SmoothScrubValueShowcase from "@/components/ui/SmoothScrubValueShowcase";

export default function Demo() {
  return <SmoothScrubValueShowcase />;
}`,
  'smooth-scrubber': `import SmoothScrubberShowcase from "@/components/ui/SmoothScrubberShowcase";

export default function Demo() {
  return <SmoothScrubberShowcase />;
}`,
  'smooth-sdf-blob-transition': `import SmoothSdfBlobTransitionShowcase from "@/components/ui/SmoothSdfBlobTransitionShowcase";

export default function Demo() {
  return <SmoothSdfBlobTransitionShowcase />;
}`,
  'smooth-sdf-circle-transition': `import SmoothSdfCircleTransitionShowcase from "@/components/ui/SmoothSdfCircleTransitionShowcase";

export default function Demo() {
  return <SmoothSdfCircleTransitionShowcase />;
}`,
  'smooth-seat-sightline': `import SmoothSeatSightlineShowcase from "@/components/ui/SmoothSeatSightlineShowcase";

export default function Demo() {
  return <SmoothSeatSightlineShowcase />;
}`,
  'smooth-sector-scan': `import SmoothSectorScanShowcase from "@/components/ui/SmoothSectorScanShowcase";

export default function Demo() {
  return <SmoothSectorScanShowcase />;
}`,
  'smooth-shader-reveal-circle-transition': `import SmoothShaderRevealCircleTransitionShowcase from "@/components/ui/SmoothShaderRevealCircleTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealCircleTransitionShowcase />;
}`,
  'smooth-shader-reveal-luma-transition': `import SmoothShaderRevealLumaTransitionShowcase from "@/components/ui/SmoothShaderRevealLumaTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealLumaTransitionShowcase />;
}`,
  'smooth-shader-reveal-noise-transition': `import SmoothShaderRevealNoiseTransitionShowcase from "@/components/ui/SmoothShaderRevealNoiseTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealNoiseTransitionShowcase />;
}`,
  'smooth-shader-reveal-planetary-transition': `import SmoothShaderRevealPlanetaryTransitionShowcase from "@/components/ui/SmoothShaderRevealPlanetaryTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealPlanetaryTransitionShowcase />;
}`,
  'smooth-shader-reveal-push-transition': `import SmoothShaderRevealPushTransitionShowcase from "@/components/ui/SmoothShaderRevealPushTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealPushTransitionShowcase />;
}`,
  'smooth-shader-reveal-stripes-transition': `import SmoothShaderRevealStripesTransitionShowcase from "@/components/ui/SmoothShaderRevealStripesTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealStripesTransitionShowcase />;
}`,
  'smooth-shader-reveal-transition': `import SmoothShaderRevealTransitionShowcase from "@/components/ui/SmoothShaderRevealTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealTransitionShowcase />;
}`,
  'smooth-shader-reveal-wipe-transition': `import SmoothShaderRevealWipeTransitionShowcase from "@/components/ui/SmoothShaderRevealWipeTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealWipeTransitionShowcase />;
}`,
  'smooth-shader-reveal-zoom-transition': `import SmoothShaderRevealZoomTransitionShowcase from "@/components/ui/SmoothShaderRevealZoomTransitionShowcase";

export default function Demo() {
  return <SmoothShaderRevealZoomTransitionShowcase />;
}`,
  'smooth-shader-tint': `import SmoothShaderTintShowcase from "@/components/ui/SmoothShaderTintShowcase";

export default function Demo() {
  return <SmoothShaderTintShowcase />;
}`,
  'smooth-shared-axis-x': `import SmoothSharedAxisXShowcase from "@/components/ui/SmoothSharedAxisXShowcase";

export default function Demo() {
  return <SmoothSharedAxisXShowcase />;
}`,
  'smooth-shared-axis-y': `import SmoothSharedAxisYShowcase from "@/components/ui/SmoothSharedAxisYShowcase";

export default function Demo() {
  return <SmoothSharedAxisYShowcase />;
}`,
  'smooth-shared-axis-z': `import SmoothSharedAxisZShowcase from "@/components/ui/SmoothSharedAxisZShowcase";

export default function Demo() {
  return <SmoothSharedAxisZShowcase />;
}`,
  'smooth-shimmer-sweep': `import SmoothShimmerSweepShowcase from "@/components/ui/SmoothShimmerSweepShowcase";

export default function Demo() {
  return <SmoothShimmerSweepShowcase />;
}`,
  'smooth-shine-text': `import SmoothShineTextShowcase from "@/components/ui/SmoothShineTextShowcase";

export default function Demo() {
  return <SmoothShineTextShowcase />;
}`,
  'smooth-short-slide-down': `import SmoothShortSlideDownShowcase from "@/components/ui/SmoothShortSlideDownShowcase";

export default function Demo() {
  return <SmoothShortSlideDownShowcase />;
}`,
  'smooth-short-slide-right': `import SmoothShortSlideRightShowcase from "@/components/ui/SmoothShortSlideRightShowcase";

export default function Demo() {
  return <SmoothShortSlideRightShowcase />;
}`,
  'smooth-shutter-print': `import SmoothShutterPrintShowcase from "@/components/ui/SmoothShutterPrintShowcase";

export default function Demo() {
  return <SmoothShutterPrintShowcase />;
}`,
  'smooth-signal-dunes': `import SmoothSignalDunesShowcase from "@/components/ui/SmoothSignalDunesShowcase";

export default function Demo() {
  return <SmoothSignalDunesShowcase />;
}`,
  'smooth-signal-wires': `import SmoothSignalWiresShowcase from "@/components/ui/SmoothSignalWiresShowcase";

export default function Demo() {
  return <SmoothSignalWiresShowcase />;
}`,
  'smooth-silk-loom': `import SmoothSilkLoomShowcase from "@/components/ui/SmoothSilkLoomShowcase";

export default function Demo() {
  return <SmoothSilkLoomShowcase />;
}`,
  'smooth-siri-orb': `import SmoothSiriOrbShowcase from "@/components/ui/SmoothSiriOrbShowcase";

export default function Demo() {
  return <SmoothSiriOrbShowcase />;
}`,
  'smooth-slide-vault': `import SmoothSlideVaultShowcase from "@/components/ui/SmoothSlideVaultShowcase";

export default function Demo() {
  return <SmoothSlideVaultShowcase />;
}`,
  'smooth-smooth-button': `import SmoothSmoothButtonShowcase from "@/components/ui/SmoothSmoothButtonShowcase";

export default function Demo() {
  return <SmoothSmoothButtonShowcase />;
}`,
  'smooth-social-hover-card': `import SmoothSocialHoverCardShowcase from "@/components/ui/SmoothSocialHoverCardShowcase";

export default function Demo() {
  return <SmoothSocialHoverCardShowcase />;
}`,
  'smooth-social-selector': `import SmoothSocialSelectorShowcase from "@/components/ui/SmoothSocialSelectorShowcase";

export default function Demo() {
  return <SmoothSocialSelectorShowcase />;
}`,
  'smooth-soft-blur-in': `import SmoothSoftBlurInShowcase from "@/components/ui/SmoothSoftBlurInShowcase";

export default function Demo() {
  return <SmoothSoftBlurInShowcase />;
}`,
  'smooth-soft-dock': `import SmoothSoftDockShowcase from "@/components/ui/SmoothSoftDockShowcase";

export default function Demo() {
  return <SmoothSoftDockShowcase />;
}`,
  'smooth-solar-blinds': `import SmoothSolarBlindsShowcase from "@/components/ui/SmoothSolarBlindsShowcase";

export default function Demo() {
  return <SmoothSolarBlindsShowcase />;
}`,
  'smooth-sparkline': `import SmoothSparklineShowcase from "@/components/ui/SmoothSparklineShowcase";

export default function Demo() {
  return <SmoothSparklineShowcase />;
}`,
  'smooth-spectral-pass': `import SmoothSpectralPassShowcase from "@/components/ui/SmoothSpectralPassShowcase";

export default function Demo() {
  return <SmoothSpectralPassShowcase />;
}`,
  'smooth-spectrum-link': `import SmoothSpectrumLinkShowcase from "@/components/ui/SmoothSpectrumLinkShowcase";

export default function Demo() {
  return <SmoothSpectrumLinkShowcase />;
}`,
  'smooth-spin-bloom': `import SmoothSpinBloomShowcase from "@/components/ui/SmoothSpinBloomShowcase";

export default function Demo() {
  return <SmoothSpinBloomShowcase />;
}`,
  'smooth-spring-scale-in': `import SmoothSpringScaleInShowcase from "@/components/ui/SmoothSpringScaleInShowcase";

export default function Demo() {
  return <SmoothSpringScaleInShowcase />;
}`,
  'smooth-squircle': `import SmoothSquircleShowcase from "@/components/ui/SmoothSquircleShowcase";

export default function Demo() {
  return <SmoothSquircleShowcase />;
}`,
  'smooth-stagger-from-center': `import SmoothStaggerFromCenterShowcase from "@/components/ui/SmoothStaggerFromCenterShowcase";

export default function Demo() {
  return <SmoothStaggerFromCenterShowcase />;
}`,
  'smooth-stagger-from-edges': `import SmoothStaggerFromEdgesShowcase from "@/components/ui/SmoothStaggerFromEdgesShowcase";

export default function Demo() {
  return <SmoothStaggerFromEdgesShowcase />;
}`,
  'smooth-step-layers': `import SmoothStepLayersShowcase from "@/components/ui/SmoothStepLayersShowcase";

export default function Demo() {
  return <SmoothStepLayersShowcase />;
}`,
  'smooth-stream-funnel': `import SmoothStreamFunnelShowcase from "@/components/ui/SmoothStreamFunnelShowcase";

export default function Demo() {
  return <SmoothStreamFunnelShowcase />;
}`,
  'smooth-stretch-stepper': `import SmoothStretchStepperShowcase from "@/components/ui/SmoothStretchStepperShowcase";

export default function Demo() {
  return <SmoothStretchStepperShowcase />;
}`,
  'smooth-studio-dial': `import SmoothStudioDialShowcase from "@/components/ui/SmoothStudioDialShowcase";

export default function Demo() {
  return <SmoothStudioDialShowcase />;
}`,
  'smooth-sunburst-chart': `import SmoothSunburstChartShowcase from "@/components/ui/SmoothSunburstChartShowcase";

export default function Demo() {
  return <SmoothSunburstChartShowcase />;
}`,
  'smooth-survey-cursor': `import SmoothSurveyCursorShowcase from "@/components/ui/SmoothSurveyCursorShowcase";

export default function Demo() {
  return <SmoothSurveyCursorShowcase />;
}`,
  'smooth-svg-clip-mask': `import SmoothSvgClipMaskShowcase from "@/components/ui/SmoothSvgClipMaskShowcase";

export default function Demo() {
  return <SmoothSvgClipMaskShowcase />;
}`,
  'smooth-svg-draw-on-scroll': `import SmoothSvgDrawOnScrollShowcase from "@/components/ui/SmoothSvgDrawOnScrollShowcase";

export default function Demo() {
  return <SmoothSvgDrawOnScrollShowcase />;
}`,
  'smooth-swap-panel': `import SmoothSwapPanelShowcase from "@/components/ui/SmoothSwapPanelShowcase";

export default function Demo() {
  return <SmoothSwapPanelShowcase />;
}`,
  'smooth-switchboard-card': `import SmoothSwitchboardCardShowcase from "@/components/ui/SmoothSwitchboardCardShowcase";

export default function Demo() {
  return <SmoothSwitchboardCardShowcase />;
}`,
  'smooth-tab-folders': `import SmoothTabFoldersShowcase from "@/components/ui/SmoothTabFoldersShowcase";

export default function Demo() {
  return <SmoothTabFoldersShowcase />;
}`,
  'smooth-theme-toggle': `import SmoothThemeToggleShowcase from "@/components/ui/SmoothThemeToggleShowcase";

export default function Demo() {
  return <SmoothThemeToggleShowcase />;
}`,
  'smooth-thermal-print': `import SmoothThermalPrintShowcase from "@/components/ui/SmoothThermalPrintShowcase";

export default function Demo() {
  return <SmoothThermalPrintShowcase />;
}`,
  'smooth-ticker-drop': `import SmoothTickerDropShowcase from "@/components/ui/SmoothTickerDropShowcase";

export default function Demo() {
  return <SmoothTickerDropShowcase />;
}`,
  'smooth-tidal-gauge': `import SmoothTidalGaugeShowcase from "@/components/ui/SmoothTidalGaugeShowcase";

export default function Demo() {
  return <SmoothTidalGaugeShowcase />;
}`,
  'smooth-time-machine-stack': `import SmoothTimeMachineStackShowcase from "@/components/ui/SmoothTimeMachineStackShowcase";

export default function Demo() {
  return <SmoothTimeMachineStackShowcase />;
}`,
  'smooth-top-down-letters': `import SmoothTopDownLettersShowcase from "@/components/ui/SmoothTopDownLettersShowcase";

export default function Demo() {
  return <SmoothTopDownLettersShowcase />;
}`,
  'smooth-tracking-stub': `import SmoothTrackingStubShowcase from "@/components/ui/SmoothTrackingStubShowcase";

export default function Demo() {
  return <SmoothTrackingStubShowcase />;
}`,
  'smooth-transfer-dial': `import SmoothTransferDialShowcase from "@/components/ui/SmoothTransferDialShowcase";

export default function Demo() {
  return <SmoothTransferDialShowcase />;
}`,
  'smooth-type-scanner': `import SmoothTypeScannerShowcase from "@/components/ui/SmoothTypeScannerShowcase";

export default function Demo() {
  return <SmoothTypeScannerShowcase />;
}`,
  'smooth-typewriter-text': `import SmoothTypewriterTextShowcase from "@/components/ui/SmoothTypewriterTextShowcase";

export default function Demo() {
  return <SmoothTypewriterTextShowcase />;
}`,
  'smooth-undo-row': `import SmoothUndoRowShowcase from "@/components/ui/SmoothUndoRowShowcase";

export default function Demo() {
  return <SmoothUndoRowShowcase />;
}`,
  'smooth-unlock-face-id': `import SmoothUnlockFaceIdShowcase from "@/components/ui/SmoothUnlockFaceIdShowcase";

export default function Demo() {
  return <SmoothUnlockFaceIdShowcase />;
}`,
  'smooth-user-account-avatar': `import SmoothUserAccountAvatarShowcase from "@/components/ui/SmoothUserAccountAvatarShowcase";

export default function Demo() {
  return <SmoothUserAccountAvatarShowcase />;
}`,
  'smooth-vector-editor-toolbar': `import SmoothVectorEditorToolbarShowcase from "@/components/ui/SmoothVectorEditorToolbarShowcase";

export default function Demo() {
  return <SmoothVectorEditorToolbarShowcase />;
}`,
  'smooth-velocity-prints': `import SmoothVelocityPrintsShowcase from "@/components/ui/SmoothVelocityPrintsShowcase";

export default function Demo() {
  return <SmoothVelocityPrintsShowcase />;
}`,
  'smooth-velvet-orbit': `import SmoothVelvetOrbitShowcase from "@/components/ui/SmoothVelvetOrbitShowcase";

export default function Demo() {
  return <SmoothVelvetOrbitShowcase />;
}`,
  'smooth-video-ambient': `import SmoothVideoAmbientShowcase from "@/components/ui/SmoothVideoAmbientShowcase";

export default function Demo() {
  return <SmoothVideoAmbientShowcase />;
}`,
  'smooth-voucher-drift': `import SmoothVoucherDriftShowcase from "@/components/ui/SmoothVoucherDriftShowcase";

export default function Demo() {
  return <SmoothVoucherDriftShowcase />;
}`,
  'smooth-wallet-card': `import SmoothWalletCardShowcase from "@/components/ui/SmoothWalletCardShowcase";

export default function Demo() {
  return <SmoothWalletCardShowcase />;
}`,
  'smooth-warped-circle-transition': `import SmoothWarpedCircleTransitionShowcase from "@/components/ui/SmoothWarpedCircleTransitionShowcase";

export default function Demo() {
  return <SmoothWarpedCircleTransitionShowcase />;
}`,
  'smooth-waterfall-chart': `import SmoothWaterfallChartShowcase from "@/components/ui/SmoothWaterfallChartShowcase";

export default function Demo() {
  return <SmoothWaterfallChartShowcase />;
}`,
  'smooth-wave-shift': `import SmoothWaveShiftShowcase from "@/components/ui/SmoothWaveShiftShowcase";

export default function Demo() {
  return <SmoothWaveShiftShowcase />;
}`,
  'smooth-wave-text': `import SmoothWaveTextShowcase from "@/components/ui/SmoothWaveTextShowcase";

export default function Demo() {
  return <SmoothWaveTextShowcase />;
}`,
  'smooth-week-rail': `import SmoothWeekRailShowcase from "@/components/ui/SmoothWeekRailShowcase";

export default function Demo() {
  return <SmoothWeekRailShowcase />;
}`,
  'smooth-width-switch': `import SmoothWidthSwitchShowcase from "@/components/ui/SmoothWidthSwitchShowcase";

export default function Demo() {
  return <SmoothWidthSwitchShowcase />;
}`,
  'smooth-window-light': `import SmoothWindowLightShowcase from "@/components/ui/SmoothWindowLightShowcase";

export default function Demo() {
  return <SmoothWindowLightShowcase />;
}`,
  'smooth-word-relay': `import SmoothWordRelayShowcase from "@/components/ui/SmoothWordRelayShowcase";

export default function Demo() {
  return <SmoothWordRelayShowcase />;
}`,
  'smooth-action-lift': `import SmoothActionLiftShowcase from "@/components/ui/SmoothActionLiftShowcase";

export default function Demo() {
  return <SmoothActionLiftShowcase />;
}`,
  'smooth-agent-avatar': `import SmoothAgentAvatarShowcase from "@/components/ui/SmoothAgentAvatarShowcase";

export default function Demo() {
  return <SmoothAgentAvatarShowcase />;
}`,
  'smooth-ai-artifact': `import SmoothAiArtifactShowcase from "@/components/ui/SmoothAiArtifactShowcase";

export default function Demo() {
  return <SmoothAiArtifactShowcase />;
}`,
  'smooth-ai-branch': `import SmoothAiBranchShowcase from "@/components/ui/SmoothAiBranchShowcase";

export default function Demo() {
  return <SmoothAiBranchShowcase />;
}`,
  'smooth-ai-citation': `import SmoothAiCitationShowcase from "@/components/ui/SmoothAiCitationShowcase";

export default function Demo() {
  return <SmoothAiCitationShowcase />;
}`,
  'smooth-ai-conversation': `import SmoothAiConversationShowcase from "@/components/ui/SmoothAiConversationShowcase";

export default function Demo() {
  return <SmoothAiConversationShowcase />;
}`,
  'smooth-ai-core': `import SmoothAiCoreShowcase from "@/components/ui/SmoothAiCoreShowcase";

export default function Demo() {
  return <SmoothAiCoreShowcase />;
}`,
  'smooth-ai-diff': `import SmoothAiDiffShowcase from "@/components/ui/SmoothAiDiffShowcase";

export default function Demo() {
  return <SmoothAiDiffShowcase />;
}`,
  'smooth-ai-loader': `import SmoothAiLoaderShowcase from "@/components/ui/SmoothAiLoaderShowcase";

export default function Demo() {
  return <SmoothAiLoaderShowcase />;
}`,
  'smooth-ai-message': `import SmoothAiMessageShowcase from "@/components/ui/SmoothAiMessageShowcase";

export default function Demo() {
  return <SmoothAiMessageShowcase />;
}`,
  'smooth-ai-prompt-input': `import SmoothAiPromptInputShowcase from "@/components/ui/SmoothAiPromptInputShowcase";

export default function Demo() {
  return <SmoothAiPromptInputShowcase />;
}`,
  'smooth-ai-reasoning': `import SmoothAiReasoningShowcase from "@/components/ui/SmoothAiReasoningShowcase";

export default function Demo() {
  return <SmoothAiReasoningShowcase />;
}`,
  'smooth-ai-response': `import SmoothAiResponseShowcase from "@/components/ui/SmoothAiResponseShowcase";

export default function Demo() {
  return <SmoothAiResponseShowcase />;
}`,
  'smooth-ai-tool-call': `import SmoothAiToolCallShowcase from "@/components/ui/SmoothAiToolCallShowcase";

export default function Demo() {
  return <SmoothAiToolCallShowcase />;
}`,
  'smooth-allocation-halo': `import SmoothAllocationHaloShowcase from "@/components/ui/SmoothAllocationHaloShowcase";

export default function Demo() {
  return <SmoothAllocationHaloShowcase />;
}`,
  'smooth-alloy-surface': `import SmoothAlloySurfaceShowcase from "@/components/ui/SmoothAlloySurfaceShowcase";

export default function Demo() {
  return <SmoothAlloySurfaceShowcase />;
}`,
  'smooth-anatomy-deck': `import SmoothAnatomyDeckShowcase from "@/components/ui/SmoothAnatomyDeckShowcase";

export default function Demo() {
  return <SmoothAnatomyDeckShowcase />;
}`,
  'smooth-animated-file-upload': `import SmoothAnimatedFileUploadShowcase from "@/components/ui/SmoothAnimatedFileUploadShowcase";

export default function Demo() {
  return <SmoothAnimatedFileUploadShowcase />;
}`,
  'smooth-apple-invites': `import SmoothAppleInvitesShowcase from "@/components/ui/SmoothAppleInvitesShowcase";

export default function Demo() {
  return <SmoothAppleInvitesShowcase />;
}`,
  'smooth-apricot-veil': `import SmoothApricotVeilShowcase from "@/components/ui/SmoothApricotVeilShowcase";

export default function Demo() {
  return <SmoothApricotVeilShowcase />;
}`,
  'smooth-arcade-pixel': `import SmoothArcadePixelShowcase from "@/components/ui/SmoothArcadePixelShowcase";

export default function Demo() {
  return <SmoothArcadePixelShowcase />;
}`,
  'smooth-ascii-render': `import SmoothAsciiRenderShowcase from "@/components/ui/SmoothAsciiRenderShowcase";

export default function Demo() {
  return <SmoothAsciiRenderShowcase />;
}`,
  'smooth-ascii-wake': `import SmoothAsciiWakeShowcase from "@/components/ui/SmoothAsciiWakeShowcase";

export default function Demo() {
  return <SmoothAsciiWakeShowcase />;
}`,
  'smooth-attachment-fill': `import SmoothAttachmentFillShowcase from "@/components/ui/SmoothAttachmentFillShowcase";

export default function Demo() {
  return <SmoothAttachmentFillShowcase />;
}`,
  'smooth-aurora-curtain': `import SmoothAuroraCurtainShowcase from "@/components/ui/SmoothAuroraCurtainShowcase";

export default function Demo() {
  return <SmoothAuroraCurtainShowcase />;
}`,
  'smooth-auth-form': `import SmoothAuthFormShowcase from "@/components/ui/SmoothAuthFormShowcase";

export default function Demo() {
  return <SmoothAuthFormShowcase />;
}`,
  'smooth-blur-out-up': `import SmoothBlurOutUpShowcase from "@/components/ui/SmoothBlurOutUpShowcase";

export default function Demo() {
  return <SmoothBlurOutUpShowcase />;
}`,
  'smooth-bokeh-flight': `import SmoothBokehFlightShowcase from "@/components/ui/SmoothBokehFlightShowcase";

export default function Demo() {
  return <SmoothBokehFlightShowcase />;
}`,
  'smooth-book': `import SmoothBookShowcase from "@/components/ui/SmoothBookShowcase";

export default function Demo() {
  return <SmoothBookShowcase />;
}`,
  'smooth-bottom-up-letters': `import SmoothBottomUpLettersShowcase from "@/components/ui/SmoothBottomUpLettersShowcase";

export default function Demo() {
  return <SmoothBottomUpLettersShowcase />;
}`,
  'smooth-breakpoint-indicator': `import SmoothBreakpointIndicatorShowcase from "@/components/ui/SmoothBreakpointIndicatorShowcase";

export default function Demo() {
  return <SmoothBreakpointIndicatorShowcase />;
}`,
  'smooth-button-copy': `import SmoothButtonCopyShowcase from "@/components/ui/SmoothButtonCopyShowcase";

export default function Demo() {
  return <SmoothButtonCopyShowcase />;
}`,
  'smooth-emoji-reaction': `import SmoothEmojiReactionShowcase from "@/components/ui/SmoothEmojiReactionShowcase";

export default function Demo() {
  return <SmoothEmojiReactionShowcase />;
}`,
  'smooth-empty': `import SmoothEmptyShowcase from "@/components/ui/SmoothEmptyShowcase";

export default function Demo() {
  return <SmoothEmptyShowcase />;
}`,
  'smooth-expandable-cards': `import SmoothExpandableCardsShowcase from "@/components/ui/SmoothExpandableCardsShowcase";

export default function Demo() {
  return <SmoothExpandableCardsShowcase />;
}`,
  'smooth-expandable-navbar': `import SmoothExpandableNavbarShowcase from "@/components/ui/SmoothExpandableNavbarShowcase";

export default function Demo() {
  return <SmoothExpandableNavbarShowcase />;
}`,
  'smooth-exposure-slider': `import SmoothExposureSliderShowcase from "@/components/ui/SmoothExposureSliderShowcase";

export default function Demo() {
  return <SmoothExposureSliderShowcase />;
}`,
  'smooth-facet-drift': `import SmoothFacetDriftShowcase from "@/components/ui/SmoothFacetDriftShowcase";

export default function Demo() {
  return <SmoothFacetDriftShowcase />;
}`,
  'smooth-fade-through': `import SmoothFadeThroughShowcase from "@/components/ui/SmoothFadeThroughShowcase";

export default function Demo() {
  return <SmoothFadeThroughShowcase />;
}`,
  'smooth-fanned-prints': `import SmoothFannedPrintsShowcase from "@/components/ui/SmoothFannedPrintsShowcase";

export default function Demo() {
  return <SmoothFannedPrintsShowcase />;
}`,
  'smooth-favicon-search': `import SmoothFaviconSearchShowcase from "@/components/ui/SmoothFaviconSearchShowcase";

export default function Demo() {
  return <SmoothFaviconSearchShowcase />;
}`,
  'smooth-field-passport': `import SmoothFieldPassportShowcase from "@/components/ui/SmoothFieldPassportShowcase";

export default function Demo() {
  return <SmoothFieldPassportShowcase />;
}`,
  'smooth-field': `import SmoothFieldShowcase from "@/components/ui/SmoothFieldShowcase";

export default function Demo() {
  return <SmoothFieldShowcase />;
}`,
  'smooth-field-trace': `import SmoothFieldTraceShowcase from "@/components/ui/SmoothFieldTraceShowcase";

export default function Demo() {
  return <SmoothFieldTraceShowcase />;
}`,
  'smooth-figma-comment': `import SmoothFigmaCommentShowcase from "@/components/ui/SmoothFigmaCommentShowcase";

export default function Demo() {
  return <SmoothFigmaCommentShowcase />;
}`,
  'smooth-filament-timer': `import SmoothFilamentTimerShowcase from "@/components/ui/SmoothFilamentTimerShowcase";

export default function Demo() {
  return <SmoothFilamentTimerShowcase />;
}`,
  'smooth-flex-reel': `import SmoothFlexReelShowcase from "@/components/ui/SmoothFlexReelShowcase";

export default function Demo() {
  return <SmoothFlexReelShowcase />;
}`,
  'smooth-floating-navbar': `import SmoothFloatingNavbarShowcase from "@/components/ui/SmoothFloatingNavbarShowcase";

export default function Demo() {
  return <SmoothFloatingNavbarShowcase />;
}`,
  'smooth-float-input': `import SmoothFloatInputShowcase from "@/components/ui/SmoothFloatInputShowcase";

export default function Demo() {
  return <SmoothFloatInputShowcase />;
}`,
  'smooth-flow-chart': `import SmoothFlowChartShowcase from "@/components/ui/SmoothFlowChartShowcase";

export default function Demo() {
  return <SmoothFlowChartShowcase />;
}`,
  'smooth-flow-hint': `import SmoothFlowHintShowcase from "@/components/ui/SmoothFlowHintShowcase";

export default function Demo() {
  return <SmoothFlowHintShowcase />;
}`,
  'smooth-fluid-hover-highlight': `import SmoothFluidHoverHighlightShowcase from "@/components/ui/SmoothFluidHoverHighlightShowcase";

export default function Demo() {
  return <SmoothFluidHoverHighlightShowcase />;
}`,
  'smooth-focus-blur-resolve': `import SmoothFocusBlurResolveShowcase from "@/components/ui/SmoothFocusBlurResolveShowcase";

export default function Demo() {
  return <SmoothFocusBlurResolveShowcase />;
}`,
  'smooth-focus-cursor': `import SmoothFocusCursorShowcase from "@/components/ui/SmoothFocusCursorShowcase";

export default function Demo() {
  return <SmoothFocusCursorShowcase />;
}`,
  'smooth-focus-image': `import SmoothFocusImageShowcase from "@/components/ui/SmoothFocusImageShowcase";

export default function Demo() {
  return <SmoothFocusImageShowcase />;
}`,
  'smooth-folder-cascade': `import SmoothFolderCascadeShowcase from "@/components/ui/SmoothFolderCascadeShowcase";

export default function Demo() {
  return <SmoothFolderCascadeShowcase />;
}`,
  'smooth-folder-reveal': `import SmoothFolderRevealShowcase from "@/components/ui/SmoothFolderRevealShowcase";

export default function Demo() {
  return <SmoothFolderRevealShowcase />;
}`,
  'smooth-folding-atlas': `import SmoothFoldingAtlasShowcase from "@/components/ui/SmoothFoldingAtlasShowcase";

export default function Demo() {
  return <SmoothFoldingAtlasShowcase />;
}`,
  'smooth-fold-tunnel': `import SmoothFoldTunnelShowcase from "@/components/ui/SmoothFoldTunnelShowcase";

export default function Demo() {
  return <SmoothFoldTunnelShowcase />;
}`,
};

export function getComponentUsage(slug) {
  return componentUsage[slug] || null;
}
