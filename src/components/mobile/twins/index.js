import LiquidGlassSheetTwin from './LiquidGlassSheetTwin';
import M3ExpressiveControlsTwin from './M3ExpressiveControlsTwin';
import CalendarMetricTwin from './CalendarMetricTwin';
import ReorderableListTwin from './ReorderableListTwin';
import ToastDialogTwin from './ToastDialogTwin';
import ChatThreadTwin from './ChatThreadTwin';
import ProgressiveBlurTwin from './ProgressiveBlurTwin';
import ImageZoomGalleryTwin from './ImageZoomGalleryTwin';
import ParticleFeedbackTwin from './ParticleFeedbackTwin';
import ContextMenuPopoverTwin from './ContextMenuPopoverTwin';
import PullToRefreshFeedTwin from './PullToRefreshFeedTwin';
import OnboardingStepperTwin from './OnboardingStepperTwin';
import SettingsScreenTwin from './SettingsScreenTwin';
import ColorTokenEngineTwin from './ColorTokenEngineTwin';
import SearchFilterSheetTwin from './SearchFilterSheetTwin';

// 10 dedicated flagship mobile UI repo twins
import PowEffectsTwin from './PowEffectsTwin';
import TransmissionZoomTwin from './TransmissionZoomTwin';
import VariableBlurTwin from './VariableBlurTwin';
import FloatingPopoverTwin from './FloatingPopoverTwin';
import HazeGlassTwin from './HazeGlassTwin';
import ReorderableGridListTwin from './ReorderableGridListTwin';
import TelephotoZoomTwin from './TelephotoZoomTwin';
import TrueSheetTwin from './TrueSheetTwin';
import SonnerNativeTwin from './SonnerNativeTwin';
import IosContextMenuTwin from './IosContextMenuTwin';
import { POW_TWINS } from './pow/powTwins';

export const MOBILE_TWINS = {
  'liquid-glass-sheet': LiquidGlassSheetTwin,
  'm3-expressive-controls': M3ExpressiveControlsTwin,
  'calendar-metric-chart': CalendarMetricTwin,
  'reorderable-list': ReorderableListTwin,
  'toast-adaptive-dialog': ToastDialogTwin,
  'chat-thread': ChatThreadTwin,
  'progressive-blur-backdrop': ProgressiveBlurTwin,
  'image-zoom-gallery': ImageZoomGalleryTwin,
  'particle-feedback': ParticleFeedbackTwin,
  'context-menu-popover': ContextMenuPopoverTwin,
  'pull-to-refresh-feed': PullToRefreshFeedTwin,
  'onboarding-stepper': OnboardingStepperTwin,
  'settings-screen': SettingsScreenTwin,
  'color-token-engine': ColorTokenEngineTwin,
  'search-filter-sheet': SearchFilterSheetTwin,

  // Flagship 10 repos
  'pow-spring-effects': PowEffectsTwin,
  'transmission-zoom-transitions': TransmissionZoomTwin,
  'variable-blur-overlays': VariableBlurTwin,
  'aheze-floating-popovers': FloatingPopoverTwin,
  'chrisbanes-haze-glass': HazeGlassTwin,
  'calvin-reorderable': ReorderableGridListTwin,
  'saket-telephoto-zoom': TelephotoZoomTwin,
  'rn-true-sheet': TrueSheetTwin,
  'sonner-native-toasts': SonnerNativeTwin,
  'rn-ios-context-menu': IosContextMenuTwin,

  // Complete EmergeTools/Pow suite (14 Effects + 19 MovingParts Transitions = 33)
  ...POW_TWINS,
};
