// perf: code-split all showcase components via React.lazy, tree-shaken named imports, on-demand chunking
import { lazy } from 'react';
import {
    Image as ImageIcon,
    MousePointerClick,
    ToggleLeft,
    PanelTop,
    Search as SearchIcon,
    CreditCard,
    Bot,
    LoaderCircle,
    ChartSpline,
    Droplets,
    Type,
    Blocks,
} from 'lucide-react';

// perf: the full prompt/code text for every component (readyDetails, ~500KB of
// template-literal strings) used to be imported here at the top level, which
// meant every page that imports `categories` from this file - including the
// main dashboard - paid for downloading and parsing all of it upfront, even
// though only the docs detail page ever renders that text. It now lives in
// ./docsRegistryDetails.js, which DocsShell.jsx loads with a dynamic import()
// only when a detail page actually renders. See that file for the data.

/**
 * Helper to register a code-split component with explicit title, slug, and lazy import
 */
function makeLazy(title, slug, importFn, fileName) {
    const Component = lazy(importFn);
    Component.displayName = title;
    return { Component, title, slug, importFn, fileName };
}

export function titleFromComponent(Comp) {
    const name = (Comp.displayName || Comp.name || 'Component').replace(/Showcase$/, '');
    return name
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .trim();
}

export function slugify(title) {
    return title
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
}

// ---------------------------------------------------------------------------
// Component registry - data-driven, code-split with React.lazy
// ---------------------------------------------------------------------------
export const categories = [
    {
        id: 'liquid-glass',
        name: 'Liquid Glass',
        icon: Droplets,
        size: 'md',
        description: 'Live WebGL2 refraction lenses, SVG displacement glass cards, and spring slide controls.',
        components: [
            { ...makeLazy('WebGL2 Glass Lens', 'webgl2-glass-lens', () => import('./ui/Webgl2GlassLensShowcase'), 'Webgl2GlassLensShowcase'), isNew: true },
            { ...makeLazy('Liquid Glass Card', 'liquid-glass-card', () => import('./ui/LiquidGlassCardShowcase'), 'LiquidGlassCardShowcase'), isNew: true },
            { ...makeLazy('Liquid Slide Confirm', 'liquid-slide-confirm', () => import('./ui/LiquidSlideConfirmShowcase'), 'LiquidSlideConfirmShowcase'), isNew: true },
            { ...makeLazy('Glass Button', 'glass-button', () => import('./ui/GlassButtonShowcase'), 'GlassButtonShowcase'), isNew: true },
            { ...makeLazy('Glass Button Group', 'glass-button-group', () => import('./ui/GlassButtonGroupShowcase'), 'GlassButtonGroupShowcase'), isNew: true },
            { ...makeLazy('Glass Action Button', 'glass-action-button', () => import('./ui/GlassActionButtonShowcase'), 'GlassActionButtonShowcase'), isNew: true },
            { ...makeLazy('Glass Switch', 'glass-switch', () => import('./ui/GlassSwitchShowcase'), 'GlassSwitchShowcase'), isNew: true },
            { ...makeLazy('Glass Checkbox', 'glass-checkbox', () => import('./ui/GlassCheckboxShowcase'), 'GlassCheckboxShowcase'), isNew: true },
            { ...makeLazy('Glass Slider', 'glass-slider', () => import('./ui/GlassSliderShowcase'), 'GlassSliderShowcase'), isNew: true },
            { ...makeLazy('Glass Input', 'glass-input', () => import('./ui/GlassInputShowcase'), 'GlassInputShowcase'), isNew: true },
            { ...makeLazy('Glass Search', 'glass-search', () => import('./ui/GlassSearchShowcase'), 'GlassSearchShowcase'), isNew: true },
            { ...makeLazy('Glass Select', 'glass-select', () => import('./ui/GlassSelectShowcase'), 'GlassSelectShowcase'), isNew: true },
            { ...makeLazy('Glass Segmented', 'glass-segmented', () => import('./ui/GlassSegmentedShowcase'), 'GlassSegmentedShowcase'), isNew: true },
            { ...makeLazy('Glass Rating', 'glass-rating', () => import('./ui/GlassRatingShowcase'), 'GlassRatingShowcase'), isNew: true },
            { ...makeLazy('Glass Tabs', 'glass-tabs', () => import('./ui/GlassTabsShowcase'), 'GlassTabsShowcase'), isNew: true },
            { ...makeLazy('Glass Tab Bar', 'glass-tab-bar', () => import('./ui/GlassTabBarShowcase'), 'GlassTabBarShowcase'), isNew: true },
            { ...makeLazy('Glass Accordion', 'glass-accordion', () => import('./ui/GlassAccordionShowcase'), 'GlassAccordionShowcase'), isNew: true },
            { ...makeLazy('Glass Breadcrumbs', 'glass-breadcrumbs', () => import('./ui/GlassBreadcrumbsShowcase'), 'GlassBreadcrumbsShowcase'), isNew: true },
            { ...makeLazy('Glass Pagination', 'glass-pagination', () => import('./ui/GlassPaginationShowcase'), 'GlassPaginationShowcase'), isNew: true },
            { ...makeLazy('Glass Dialog', 'glass-dialog', () => import('./ui/GlassDialogShowcase'), 'GlassDialogShowcase'), isNew: true },
            { ...makeLazy('Glass Toast', 'glass-toast', () => import('./ui/GlassToastShowcase'), 'GlassToastShowcase'), isNew: true },
            { ...makeLazy('Glass Tooltip', 'glass-tooltip', () => import('./ui/GlassTooltipShowcase'), 'GlassTooltipShowcase'), isNew: true },
            { ...makeLazy('Glass Counter', 'glass-counter', () => import('./ui/GlassCounterShowcase'), 'GlassCounterShowcase'), isNew: true },
            { ...makeLazy('Glass Carousel', 'glass-carousel', () => import('./ui/GlassCarouselShowcase'), 'GlassCarouselShowcase'), isNew: true },
            { ...makeLazy('Glass Badge', 'glass-badge', () => import('./ui/GlassBadgeShowcase'), 'GlassBadgeShowcase'), isNew: true },
            { ...makeLazy('Glass Gauge', 'glass-gauge', () => import('./ui/GlassGaugeShowcase'), 'GlassGaugeShowcase'), isNew: true },
            { ...makeLazy('Glass Date Reel', 'glass-date-reel', () => import('./ui/GlassDateReelShowcase'), 'GlassDateReelShowcase'), isNew: true },
            { ...makeLazy('Glass Popover', 'glass-popover', () => import('./ui/GlassPopoverShowcase'), 'GlassPopoverShowcase'), isNew: true },
            { ...makeLazy('Glass Alert', 'glass-alert', () => import('./ui/GlassAlertShowcase'), 'GlassAlertShowcase'), isNew: true },
            { ...makeLazy('Glass Avatar', 'glass-avatar', () => import('./ui/GlassAvatarShowcase'), 'GlassAvatarShowcase'), isNew: true },
            { ...makeLazy('Glass Drawer', 'glass-drawer', () => import('./ui/GlassDrawerShowcase'), 'GlassDrawerShowcase'), isNew: true },
            { ...makeLazy('Glass List', 'glass-list', () => import('./ui/GlassListShowcase'), 'GlassListShowcase'), isNew: true },
            { ...makeLazy('Glass Progress', 'glass-progress', () => import('./ui/GlassProgressShowcase'), 'GlassProgressShowcase'), isNew: true },
            { ...makeLazy('Glass Radio', 'glass-radio', () => import('./ui/GlassRadioShowcase'), 'GlassRadioShowcase'), isNew: true },
            { ...makeLazy('Glass Skeleton', 'glass-skeleton', () => import('./ui/GlassSkeletonShowcase'), 'GlassSkeletonShowcase'), isNew: true },
            { ...makeLazy('Glass Table', 'glass-table', () => import('./ui/GlassTableShowcase'), 'GlassTableShowcase'), isNew: true },
            { ...makeLazy('Glass Divider', 'glass-divider', () => import('./ui/GlassDividerShowcase'), 'GlassDividerShowcase'), isNew: true },
            { ...makeLazy('Glass Textarea', 'glass-textarea', () => import('./ui/GlassTextareaShowcase'), 'GlassTextareaShowcase'), isNew: true },
            { ...makeLazy('Fluted Glass', 'fluted-glass', () => import('./ui/FlutedGlassShowcase'), 'FlutedGlassShowcase'), isNew: true },
        ],
    },
    {
        id: 'ai-ui',
        name: 'UI for AI',
        icon: Bot,
        size: 'md',
        description: 'Interactive AI interfaces, Claude-style reasoning streams, thinking indicators, and 3D assistant companions.',
        components: [
            makeLazy('Marbled Fluid Orb', 'marbled-fluid-orb', () => import('./ui/MarbledFluidOrbShowcase'), 'MarbledFluidOrbShowcase'),
            makeLazy('Particle Morph Orb', 'particle-morph-orb', () => import('./ui/ParticleMorphOrbShowcase'), 'ParticleMorphOrbShowcase'),
            { ...makeLazy('Dither Effort', 'dither-effort', () => import('./ui/DitherEffortShowcase'), 'DitherEffortShowcase'), isNew: true },
            { ...makeLazy('Liquid Effort', 'liquid-effort', () => import('./ui/LiquidEffortShowcase'), 'LiquidEffortShowcase'), isNew: true },
            { ...makeLazy('Long Press React', 'long-press-react', () => import('./ui/LongPressReactShowcase'), 'LongPressReactShowcase'), isNew: true },
            { ...makeLazy('Liquid Message', 'liquid-message', () => import('./ui/LiquidMessageShowcase'), 'LiquidMessageShowcase'), isNew: true },
            { ...makeLazy('Glass Status', 'glass-status', () => import('./ui/GlassStatusShowcase'), 'GlassStatusShowcase'), isNew: true },
            { ...makeLazy('Dither Status', 'dither-status', () => import('./ui/DitherStatusShowcase'), 'DitherStatusShowcase'), isNew: true },
            { ...makeLazy('Cat Badge', 'cat-badge', () => import('./ui/CatBadgeShowcase'), 'CatBadgeShowcase'), isNew: true },
            { ...makeLazy('Agent Thinking', 'agent-thinking', () => import('./ui/AgentThinkingShowcase'), 'AgentThinkingShowcase'), isNew: true },
            { ...makeLazy('Composer Loader', 'composer-loader', () => import('./ui/ComposerLoaderShowcase'), 'ComposerLoaderShowcase'), isNew: true },
            { ...makeLazy('Agent Stream Log', 'agent-stream-log', () => import('./ui/AgentStreamLogShowcase'), 'AgentStreamLogShowcase'), isNew: true },
            { ...makeLazy('Animated Beam', 'animated-beam', () => import('./ui/AnimatedBeamShowcase'), 'AnimatedBeamShowcase'), isNew: true },
            { ...makeLazy('Scramble Text', 'scramble-text', () => import('./ui/ScrambleTextShowcase'), 'ScrambleTextShowcase'), isNew: true },
            { ...makeLazy('Cursor Trail', 'cursor-trail', () => import('./ui/CursorTrailShowcase'), 'CursorTrailShowcase'), isNew: true },
            { ...makeLazy('Prompt Composer', 'prompt-composer', () => import('./ui/PromptComposerShowcase'), 'PromptComposerShowcase'), isNew: true },
            { ...makeLazy('AI Tool Approval', 'ai-tool-approval', () => import('./ui/AiToolApprovalShowcase'), 'AiToolApprovalShowcase'), isNew: true },
            { ...makeLazy('Agent Ring', 'agent-ring', () => import('./ui/AgentRingShowcase'), 'AgentRingShowcase'), isNew: true },
            { ...makeLazy('Voice Bloom', 'voice-bloom', () => import('./ui/VoiceBloomShowcase'), 'VoiceBloomShowcase'), isNew: true },
            { ...makeLazy('AI Citations', 'ai-citations', () => import('./ui/AiCitationsShowcase'), 'AiCitationsShowcase'), isNew: true },
        ],
    },
    {
        id: 'bgs',
        name: 'Animated Backgrounds',
        icon: ImageIcon,
        size: 'lg',
        description: 'Full-bleed animated backdrops - particles, gradients, grids, and warp effects.',
        components: [
            makeLazy('Soft Aurora', 'soft-aurora', () => import('./ui/SoftAuroraShowcase'), 'SoftAuroraShowcase'),
            makeLazy('Particle Wave', 'particle-wave', () => import('./ui/ParticleWaveShowcase'), 'ParticleWaveShowcase'),
            makeLazy('Hyperspeed Warp', 'hyperspeed-warp', () => import('./ui/HyperspeedWarpShowcase'), 'HyperspeedWarpShowcase'),
            makeLazy('Refracted Beams', 'refracted-beams', () => import('./ui/RefractedBeamsShowcase'), 'RefractedBeamsShowcase'),
            makeLazy('Real Snow Background', 'pixel-snow-background', () => import('./ui/PixelSnowBackgroundShowcase'), 'PixelSnowBackgroundShowcase'),
            makeLazy('Gradient Wave Background', 'gradient-wave-background', () => import('./ui/GradientWaveBackgroundShowcase'), 'GradientWaveBackgroundShowcase'),
            { ...makeLazy('Pixel Cloud Background', 'pixel-cloud-background', () => import('./ui/PixelCloudBackgroundShowcase'), 'PixelCloudBackgroundShowcase'), isNew: true },
            { ...makeLazy('Noise Effect', 'noise-effect', () => import('./ui/NoiseEffectShowcase'), 'NoiseEffectShowcase'), isNew: true },
            { ...makeLazy('Dot Grid Blocks', 'dot-grid-blocks', () => import('./ui/DotGridBlocksShowcase'), 'DotGridBlocksShowcase'), isNew: true },
            { ...makeLazy('Shader Mesh Gradient', 'shader-mesh-gradient', () => import('./ui/ShaderMeshGradientShowcase'), 'ShaderMeshGradientShowcase'), isNew: true },
            { ...makeLazy('Meteors', 'meteors', () => import('./ui/MeteorsShowcase'), 'MeteorsShowcase'), isNew: true },
            { ...makeLazy('Flickering Grid', 'flickering-grid', () => import('./ui/FlickeringGridShowcase'), 'FlickeringGridShowcase'), isNew: true },
            { ...makeLazy('Retro Grid', 'retro-grid', () => import('./ui/RetroGridShowcase'), 'RetroGridShowcase'), isNew: true },
            { ...makeLazy('Ripple Field', 'ripple-field', () => import('./ui/RippleFieldShowcase'), 'RippleFieldShowcase'), isNew: true },
            { ...makeLazy('Orbiting Circles', 'orbiting-circles', () => import('./ui/OrbitingCirclesShowcase'), 'OrbitingCirclesShowcase'), isNew: true },
            { ...makeLazy('Shooting Stars', 'shooting-stars', () => import('./ui/ShootingStarsShowcase'), 'ShootingStarsShowcase'), isNew: true },
            { ...makeLazy('Progressive Blur', 'progressive-blur', () => import('./ui/ProgressiveBlurShowcase'), 'ProgressiveBlurShowcase'), isNew: true },
        ],
    },
    {
        id: 'buttons',
        name: 'Buttons',
        icon: MousePointerClick,
        size: 'sm',
        description: 'Tactile, physically-animated buttons - press states, glows, and material effects.',
        components: [
            makeLazy('Gloss Button', 'gloss-button', () => import('./ui/GlossButtonShowcase'), 'GlossButtonShowcase'),
            makeLazy('Book A Call Button', 'book-a-call-button', () => import('./ui/BookACallButtonShowcase'), 'BookACallButtonShowcase'),
            { ...makeLazy('Copy Code Button', 'copy-code-button', () => import('./ui/CopyCodeButtonShowcase'), 'CopyCodeButtonShowcase'), isNew: true },
            { ...makeLazy('Duration Book Call Button', 'duration-book-call-button', () => import('./ui/DurationBookCallButtonShowcase'), 'DurationBookCallButtonShowcase'), isNew: true },
            { ...makeLazy('Pill Hover', 'pill-hover', () => import('./ui/PillHoverShowcase'), 'PillHoverShowcase'), isNew: true },
            { ...makeLazy('Shimmer Button', 'shimmer-button', () => import('./ui/ShimmerButtonShowcase'), 'ShimmerButtonShowcase'), isNew: true },
            { ...makeLazy('Magnetic Button', 'magnetic-button', () => import('./ui/MagneticButtonShowcase'), 'MagneticButtonShowcase'), isNew: true },
            { ...makeLazy('Border Beam Button', 'border-beam-button', () => import('./ui/BorderBeamButtonShowcase'), 'BorderBeamButtonShowcase'), isNew: true },
            { ...makeLazy('Animated Icon Pack', 'animated-icon-pack', () => import('./ui/AnimatedIconPackShowcase'), 'AnimatedIconPackShowcase'), isNew: true },
            { ...makeLazy('Pulsating Button', 'pulsating-button', () => import('./ui/PulsatingButtonShowcase'), 'PulsatingButtonShowcase'), isNew: true },
            { ...makeLazy('Hold Button', 'hold-button', () => import('./ui/HoldButtonShowcase'), 'HoldButtonShowcase'), isNew: true },
            { ...makeLazy('Undo Button', 'undo-button', () => import('./ui/UndoButtonShowcase'), 'UndoButtonShowcase'), isNew: true },
            { ...makeLazy('Save Button', 'save-button', () => import('./ui/SaveButtonShowcase'), 'SaveButtonShowcase'), isNew: true },
            { ...makeLazy('Magnetic Wrap', 'magnetic-wrap', () => import('./ui/MagneticWrapShowcase'), 'MagneticWrapShowcase'), isNew: true },
        ],
    },
    {
        id: 'toggles',
        name: 'Toggles',
        icon: ToggleLeft,
        size: 'sm',
        description: 'Switches and toggles with elastic, skeuomorphic, and ambient motion.',
        components: [
            { ...makeLazy('Emoji Board', 'emoji-board', () => import('./ui/EmojiBoardShowcase'), 'EmojiBoardShowcase'), isNew: true },
            { ...makeLazy('Liquid Color Picker', 'liquid-color-picker', () => import('./ui/LiquidColorPickerShowcase'), 'LiquidColorPickerShowcase'), isNew: true },
            { ...makeLazy('Theme Sweep Toggle', 'theme-sweep-toggle', () => import('./ui/ThemeSweepToggleShowcase'), 'ThemeSweepToggleShowcase'), isNew: true },
            { ...makeLazy('Dither Theme Toggle', 'dither-theme-toggle', () => import('./ui/DitherThemeToggleShowcase'), 'DitherThemeToggleShowcase'), isNew: true },
            { ...makeLazy('Liquid Boost', 'liquid-boost', () => import('./ui/LiquidBoostShowcase'), 'LiquidBoostShowcase'), isNew: true },
            { ...makeLazy('Dither Toggle', 'dither-toggle', () => import('./ui/DitherToggleShowcase'), 'DitherToggleShowcase'), isNew: true },
            { ...makeLazy('Segmented Control', 'segmented-control', () => import('./ui/SegmentedControlShowcase'), 'SegmentedControlShowcase'), isNew: true },
        ],
    },
    {
        id: 'charts',
        name: 'Charts',
        icon: ChartSpline,
        size: 'md',
        description: 'Inspectable chart cards and a dotted globe, all sized in container query units off one width.',
        components: [
            { ...makeLazy('Dot Plan Chart', 'dot-plan-chart', () => import('./ui/DotPlanChartShowcase'), 'DotPlanChartShowcase'), isNew: true },
            { ...makeLazy('Area Chart', 'area-chart', () => import('./ui/AreaChartShowcase'), 'AreaChartShowcase'), isNew: true },
            { ...makeLazy('Growth Chart', 'growth-chart', () => import('./ui/GrowthChartShowcase'), 'GrowthChartShowcase'), isNew: true },
            { ...makeLazy('Glow Cash Chart', 'glow-cash-chart', () => import('./ui/GlowCashChartShowcase'), 'GlowCashChartShowcase'), isNew: true },
            { ...makeLazy('Traffic Globe', 'traffic-globe', () => import('./ui/TrafficGlobeShowcase'), 'TrafficGlobeShowcase'), isNew: true },
            { ...makeLazy('Rolling Counter', 'rolling-counter', () => import('./ui/RollingCounterShowcase'), 'RollingCounterShowcase'), isNew: true },
            { ...makeLazy('Animated Number', 'animated-number', () => import('./ui/AnimatedNumberShowcase'), 'AnimatedNumberShowcase'), isNew: true },
            { ...makeLazy('Sliding Number', 'sliding-number', () => import('./ui/SlidingNumberShowcase'), 'SlidingNumberShowcase'), isNew: true },
        ],
    },
    {
        id: 'loaders',
        name: 'Loaders',
        icon: LoaderCircle,
        size: 'sm',
        description: 'Canvas-painted spinners that carry their own light and their own pixels.',
        components: [
            { ...makeLazy('Dither Reveal', 'dither-reveal', () => import('./ui/DitherRevealShowcase'), 'DitherRevealShowcase'), isNew: true },
            { ...makeLazy('Glass Loader', 'glass-loader', () => import('./ui/GlassLoaderShowcase'), 'GlassLoaderShowcase'), isNew: true },
            { ...makeLazy('Dither Loader', 'dither-loader', () => import('./ui/DitherLoaderShowcase'), 'DitherLoaderShowcase'), isNew: true },
            { ...makeLazy('Clip-Path Reveal', 'clip-path-reveal', () => import('./ui/ClipPathRevealShowcase'), 'ClipPathRevealShowcase'), isNew: true },
        ],
    },
    {
        id: 'navbars',
        name: 'Navbars',
        icon: PanelTop,
        size: 'lg',
        description: 'Floating, sticky, and responsive navigation bars with spring physics.',
        components: [
            makeLazy('Pill Expand Navbar', 'pill-expand-navbar', () => import('./ui/PillExpandNavbarShowcase'), 'PillExpandNavbarShowcase'),
            makeLazy('Dark Mode Mobile Navbar', 'dark-mode-mobile-navbar', () => import('./ui/DarkModeMobileNavbarShowcase'), 'DarkModeMobileNavbarShowcase'),
            { ...makeLazy('Glass Action Dock', 'glass-action-dock', () => import('./ui/GlassActionDockShowcase'), 'GlassActionDockShowcase'), isNew: true },
            { ...makeLazy('Skeleton Nav Reveal', 'skeleton-nav-reveal', () => import('./ui/SkeletonNavRevealShowcase'), 'SkeletonNavRevealShowcase'), isNew: true },
            { ...makeLazy('Glass Stretch Nav', 'glass-stretch-nav', () => import('./ui/GlassStretchNavShowcase'), 'GlassStretchNavShowcase'), isNew: true },
            { ...makeLazy('Expanding Nav', 'expanding-nav', () => import('./ui/ExpandingNavShowcase'), 'ExpandingNavShowcase'), isNew: true },
            { ...makeLazy('Share Sheet Toolbar', 'share-sheet-toolbar', () => import('./ui/ShareSheetToolbarShowcase'), 'ShareSheetToolbarShowcase'), isNew: true },
            { ...makeLazy('Liquid Glass Nav', 'liquid-glass-nav', () => import('./ui/LiquidGlassNavShowcase'), 'LiquidGlassNavShowcase'), isNew: true },
            { ...makeLazy('Reading Progress Pill', 'reading-progress-pill', () => import('./ui/ReadingProgressPillShowcase'), 'ReadingProgressPillShowcase'), isNew: true },
            { ...makeLazy('Magnetic Dock', 'magnetic-dock', () => import('./ui/MagneticDockShowcase'), 'MagneticDockShowcase'), isNew: true },
            { ...makeLazy('Dynamic Island', 'dynamic-island', () => import('./ui/DynamicIslandShowcase'), 'DynamicIslandShowcase'), isNew: true },
            { ...makeLazy('Dynamic Toolbar', 'dynamic-toolbar', () => import('./ui/DynamicToolbarShowcase'), 'DynamicToolbarShowcase'), isNew: true },
            { ...makeLazy('Animated Background', 'animated-background', () => import('./ui/AnimatedBackgroundShowcase'), 'AnimatedBackgroundShowcase'), isNew: true },
            { ...makeLazy('Morphing Popover', 'morphing-popover', () => import('./ui/MorphingPopoverShowcase'), 'MorphingPopoverShowcase'), isNew: true },
            { ...makeLazy('Scroll Progress Bar', 'scroll-progress-bar', () => import('./ui/ScrollProgressBarShowcase'), 'ScrollProgressBarShowcase'), isNew: true },
            { ...makeLazy('Expandable Toolbar', 'expandable-toolbar', () => import('./ui/ExpandableToolbarShowcase'), 'ExpandableToolbarShowcase'), isNew: true },
        ],
    },
    {
        id: 'search-bars',
        name: 'Search Bars',
        icon: SearchIcon,
        size: 'sm',
        description: 'Search inputs that animate between states: an animated search demo showing live-typing suggestion states, and a command palette that starts as a 50px pill and expands into a full keyboard-driven list with debounced async results.',
        components: [
            makeLazy('Animated Search Demo', 'animated-search-demo', () => import('./ui/AnimatedSearchDemo'), 'AnimatedSearchDemo'),
            { ...makeLazy('Command Search', 'command-search', () => import('./ui/CommandSearchShowcase'), 'CommandSearchShowcase'), isNew: true },
        ],
    },
    {
        id: 'cards',
        name: 'Cards',
        icon: CreditCard,
        size: 'md',
        description: 'Layered, interactive, and tactile card components with physical animations.',
        components: [
            { ...makeLazy('Health Stack', 'health-stack', () => import('./ui/HealthStackV2Showcase'), 'HealthStackV2Showcase'), isNew: true },
            { ...makeLazy('Liquid FAQ', 'liquid-faq', () => import('./ui/LiquidFAQShowcase'), 'LiquidFAQShowcase'), isNew: true },
            { ...makeLazy('Liquid Todo', 'liquid-todo', () => import('./ui/LiquidTodoShowcase'), 'LiquidTodoShowcase'), isNew: true },
            { ...makeLazy('Receipt Printer', 'receipt-printer', () => import('./ui/ReceiptPrinterShowcase'), 'ReceiptPrinterShowcase'), isNew: true },
            { ...makeLazy('OTP Pin Input', 'otp-pin-input', () => import('./ui/OtpPinInputShowcase'), 'OtpPinInputShowcase'), isNew: true },
            { ...makeLazy('Spotlight Cards', 'spotlight-cards', () => import('./ui/SpotlightCardsShowcase'), 'SpotlightCardsShowcase'), isNew: true },
            { ...makeLazy('Infinite Marquee', 'infinite-marquee', () => import('./ui/InfiniteMarqueeShowcase'), 'InfiniteMarqueeShowcase'), isNew: true },
            { ...makeLazy('Flip Countdown', 'flip-countdown', () => import('./ui/FlipCountdownShowcase'), 'FlipCountdownShowcase'), isNew: true },
            { ...makeLazy('3D Tilt Card', 'tilt-card', () => import('./ui/TiltCardShowcase'), 'TiltCardShowcase'), isNew: true },
            { ...makeLazy('Timeline Reveal', 'timeline-reveal', () => import('./ui/TimelineRevealShowcase'), 'TimelineRevealShowcase'), isNew: true },
            { ...makeLazy('Blur Vignette', 'blur-vignette', () => import('./ui/BlurVignetteShowcase'), 'BlurVignetteShowcase'), isNew: true },
            { ...makeLazy('Morphing Dialog', 'morphing-dialog', () => import('./ui/MorphingDialogShowcase'), 'MorphingDialogShowcase'), isNew: true },
            { ...makeLazy('Image Comparison', 'image-comparison', () => import('./ui/ImageComparisonShowcase'), 'ImageComparisonShowcase'), isNew: true },
            { ...makeLazy('Border Trail', 'border-trail', () => import('./ui/BorderTrailShowcase'), 'BorderTrailShowcase'), isNew: true },
            { ...makeLazy('Glow Effect', 'glow-effect', () => import('./ui/GlowEffectShowcase'), 'GlowEffectShowcase'), isNew: true },
            { ...makeLazy('Animated Group', 'animated-group', () => import('./ui/AnimatedGroupShowcase'), 'AnimatedGroupShowcase'), isNew: true },
            { ...makeLazy('Transition Panel', 'transition-panel', () => import('./ui/TransitionPanelShowcase'), 'TransitionPanelShowcase'), isNew: true },
            { ...makeLazy('Bento Grid', 'bento-grid', () => import('./ui/BentoGridShowcase'), 'BentoGridShowcase'), isNew: true },
            { ...makeLazy('Card Stack', 'card-stack', () => import('./ui/CardStackShowcase'), 'CardStackShowcase'), isNew: true },
            { ...makeLazy('Card Flip', 'card-flip', () => import('./ui/CardFlipShowcase'), 'CardFlipShowcase'), isNew: true },
            { ...makeLazy('Pricing Toggle', 'pricing-toggle', () => import('./ui/PricingToggleShowcase'), 'PricingToggleShowcase'), isNew: true },
            { ...makeLazy('Motion Carousel', 'motion-carousel', () => import('./ui/MotionCarouselShowcase'), 'MotionCarouselShowcase'), isNew: true },
            { ...makeLazy('Custom Cursor', 'custom-cursor', () => import('./ui/CustomCursorShowcase'), 'CustomCursorShowcase'), isNew: true },
            { ...makeLazy('Motion Dialog', 'motion-dialog', () => import('./ui/MotionDialogShowcase'), 'MotionDialogShowcase'), isNew: true },
            { ...makeLazy('Motion Disclosure', 'motion-disclosure', () => import('./ui/MotionDisclosureShowcase'), 'MotionDisclosureShowcase'), isNew: true },
            { ...makeLazy('Infinite Slider', 'infinite-slider', () => import('./ui/InfiniteSliderShowcase'), 'InfiniteSliderShowcase'), isNew: true },
            { ...makeLazy('Spotlight Lens', 'spotlight-lens', () => import('./ui/SpotlightLensShowcase'), 'SpotlightLensShowcase'), isNew: true },
            { ...makeLazy('Tilt Panel', 'tilt-panel', () => import('./ui/TiltPanelShowcase'), 'TiltPanelShowcase'), isNew: true },
        ],
    },
    {
        id: 'text-effects',
        name: 'Text & Motion',
        icon: Type,
        size: 'md',
        description: 'Kinetic typography, cycling phrases, morphing labels, and circular text stamps.',
        components: [
            { ...makeLazy('Text Loop', 'text-loop', () => import('./ui/TextLoopShowcase'), 'TextLoopShowcase'), isNew: true },
            { ...makeLazy('Text Morph', 'text-morph', () => import('./ui/TextMorphShowcase'), 'TextMorphShowcase'), isNew: true },
            { ...makeLazy('Text Roll', 'text-roll', () => import('./ui/TextRollShowcase'), 'TextRollShowcase'), isNew: true },
            { ...makeLazy('Text Shimmer', 'text-shimmer', () => import('./ui/TextShimmerShowcase'), 'TextShimmerShowcase'), isNew: true },
            { ...makeLazy('Spinning Text', 'spinning-text', () => import('./ui/SpinningTextShowcase'), 'SpinningTextShowcase'), isNew: true },
            { ...makeLazy('Typing Animation', 'typing-animation', () => import('./ui/TypingAnimationShowcase'), 'TypingAnimationShowcase'), isNew: true },
            { ...makeLazy('Word Rotate', 'word-rotate', () => import('./ui/WordRotateShowcase'), 'WordRotateShowcase'), isNew: true },
            { ...makeLazy('Spoiler Text', 'spoiler-text', () => import('./ui/SpoilerTextShowcase'), 'SpoilerTextShowcase'), isNew: true },
            { ...makeLazy('In View Reveal', 'in-view-reveal', () => import('./ui/InViewRevealShowcase'), 'InViewRevealShowcase'), isNew: true },
            { ...makeLazy('Text Effect', 'text-effect', () => import('./ui/TextEffectShowcase'), 'TextEffectShowcase'), isNew: true },
            { ...makeLazy('Text Scramble', 'text-scramble', () => import('./ui/TextScrambleShowcase'), 'TextScrambleShowcase'), isNew: true },
            { ...makeLazy('Text Shimmer Wave', 'text-shimmer-wave', () => import('./ui/TextShimmerWaveShowcase'), 'TextShimmerWaveShowcase'), isNew: true },
        ],
    },
    {
        id: 'app-widgets',
        name: 'App & Docs UI',
        icon: Blocks,
        size: 'lg',
        description: 'Production app widgets — kanban, heatmaps, calendars, dropzones, file trees, and documentation blocks.',
        components: [
            { ...makeLazy('Kanban Board', 'kanban-board', () => import('./ui/KanbanBoardShowcase'), 'KanbanBoardShowcase'), isNew: true },
            { ...makeLazy('Contribution Graph', 'contribution-graph', () => import('./ui/ContributionGraphShowcase'), 'ContributionGraphShowcase'), isNew: true },
            { ...makeLazy('Mini Calendar', 'mini-calendar', () => import('./ui/MiniCalendarShowcase'), 'MiniCalendarShowcase'), isNew: true },
            { ...makeLazy('QR Code Card', 'qr-code-card', () => import('./ui/QrCodeCardShowcase'), 'QrCodeCardShowcase'), isNew: true },
            { ...makeLazy('Dropzone', 'dropzone', () => import('./ui/DropzoneShowcase'), 'DropzoneShowcase'), isNew: true },
            { ...makeLazy('Choicebox', 'choicebox', () => import('./ui/ChoiceboxShowcase'), 'ChoiceboxShowcase'), isNew: true },
            { ...makeLazy('Tag Picker', 'tag-picker', () => import('./ui/TagPickerShowcase'), 'TagPickerShowcase'), isNew: true },
            { ...makeLazy('File Tree', 'file-tree', () => import('./ui/FileTreeShowcase'), 'FileTreeShowcase'), isNew: true },
            { ...makeLazy('Avatar Circles', 'avatar-circles', () => import('./ui/AvatarCirclesShowcase'), 'AvatarCirclesShowcase'), isNew: true },
            { ...makeLazy('Animated List', 'animated-list', () => import('./ui/AnimatedListShowcase'), 'AnimatedListShowcase'), isNew: true },
            { ...makeLazy('Choice Poll', 'choice-poll', () => import('./ui/ChoicePollShowcase'), 'ChoicePollShowcase'), isNew: true },
            { ...makeLazy('Sortable List', 'sortable-list', () => import('./ui/SortableListShowcase'), 'SortableListShowcase'), isNew: true },
            { ...makeLazy('Lightboard', 'lightboard', () => import('./ui/LightboardShowcase'), 'LightboardShowcase'), isNew: true },
            { ...makeLazy('Signature Pad', 'signature-pad', () => import('./ui/SignaturePadShowcase'), 'SignaturePadShowcase'), isNew: true },
            { ...makeLazy('Detent Dial', 'detent-dial', () => import('./ui/DetentDialShowcase'), 'DetentDialShowcase'), isNew: true },
            { ...makeLazy('Docs Callout', 'docs-callout', () => import('./ui/DocsCalloutShowcase'), 'DocsCalloutShowcase'), isNew: true },
            { ...makeLazy('Docs Steps', 'docs-steps', () => import('./ui/DocsStepsShowcase'), 'DocsStepsShowcase'), isNew: true },
            { ...makeLazy('Docs Type Table', 'docs-type-table', () => import('./ui/DocsTypeTableShowcase'), 'DocsTypeTableShowcase'), isNew: true },
            { ...makeLazy('Motion Accordion', 'motion-accordion', () => import('./ui/MotionAccordionShowcase'), 'MotionAccordionShowcase'), isNew: true },
        ],
    },
];


export function findComponentBySlug(slug) {
    for (const category of categories) {
        const entry = category.components.find((c) => c.slug === slug || (slug === 'claude-thinking-orb' && c.slug === 'fluid-morph-orb'));
        if (entry) return { category, entry };
    }
    return null;
}
