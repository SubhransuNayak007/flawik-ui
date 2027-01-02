/**
 * How each component is built, in enough detail for a coding agent to make it
 * from nothing. componentDocs.js says what a component is and how it behaves;
 * this says how to construct it: the technique, the measurements, the timing.
 * componentPrompts.js joins the two into the prompt a visitor copies.
 *
 * palette   'ui'    black, white, neutral greys and one blue accent
 *           'own'   the component's subject is colour; `colours` lists it
 * packages  what the build needs beyond React and Tailwind
 * build     the construction, in the order you would do it
 * check     the thing that is easy to get wrong
 */
const ui = (packages, build, check) => ({ palette: 'ui', packages, build, check });
const own = (colours, packages, build, check) => ({ palette: 'own', colours, packages, build, check });

const MOTION = ['framer-motion'];
const MOTION_ICONS = ['framer-motion', 'lucide-react'];
const THREE = ['three'];

export const componentRecipes = {
  // ── UI for AI ────────────────────────────────────────────────────────────
  'marbled-fluid-orb': own('milk, apricot, rose, coral and violet, folded like poured paint', [], [
    'Use one canvas with plain WebGL: a fragment shader on a full-canvas triangle, no sphere mesh and no 3D library. Work out each pixel\u2019s point on a ball from its distance to the centre, and fade the last pixel of the edge for clean anti-aliasing.',
    'Turn that point by a 3 × 3 rotation, then bend it twice by adding sines of its own swizzled coordinates (strengths 0.42 and 0.24). Feed the result into three sine bands, so straight stripes become folds.',
    'Mix the colours along the bands: milk #FFF7F2, apricot #FFB080, rose #FF5C87, coral #FA2654 and violet #9945E6. Add a thin milky vein where one band crosses zero.',
    'Light it from the upper left. Deepen the shaded side by squaring its own colour rather than adding grey, then add a pale rose rim and one soft highlight with a small bright core.',
    'Turn it 0.22 radians a second at rest. Let a drag roll it, keep the throw\u2019s speed and ease that back to rest. Hovering makes the marble flow about twice as fast.',
    'Show it at 40px in a pill beside a status phrase that changes every 2.4s with a short blur crossfade. Size the pill to the longest phrase, so it never jumps.',
  ], 'Pause off screen, draw a single still frame with prefers-reduced-motion, and show a radial gradient of the same colours where WebGL is missing.'),
  'particle-morph-orb': own('near-white points with a cold blue cast on a dark ground, brightest where the mesh folds over itself', THREE, [
    'Take about 1,900 vertices from a sphere of 54 by 36 segments, so the points sit in latitude rings, and draw them as one THREE.Points object tilted by about 30°.',
    'Displace every point along its normal in the vertex shader: a slow four-lobed wave, two octaves of 3D simplex noise, and a faint overall breathing.',
    'Draw each point as a soft round sprite in the fragment shader with additive blending. Vary its size and opacity with depth.',
    'Keep the animation in one uTime uniform so no geometry is rebuilt per frame.',
    'Show it small, beside a status phrase, as a reasoning indicator.',
  ], 'Every point must stay inside the canvas at the largest displacement; leave a margin around the sphere.'),
  'dither-effort': ui([], [
    'Make a rounded track, at most 480px wide, with the four level names laid out under it on the same four stops.',
    'Paint the fill on a canvas in square cells. Compare a left-to-right density ramp with an ordered Bayer matrix, so the edge breaks into pixels instead of ending in a line.',
    'Give each level its own ink, stepping up in strength from Low to Extreme.',
    'Snap the thumb to a stop on release with cubic-bezier(.2,.88,.3,1.3), a slight overshoot. Let it follow the pointer freely while held.',
    'Implement it as one role="slider" with aria-valuetext set to the level name.',
  ], 'Size the canvas from its measured box times devicePixelRatio, on whole pixels, or the dither turns to mush.'),
  'liquid-effort': ui([], [
    'Make a rounded glass track, at most 480px wide, with the four level names under their stops.',
    'Build the glass from layers: a translucent base, a brighter top inner edge, a darker bottom inner edge and a soft outer shadow.',
    'Fill it with a lit slab that ends under a 64px glass thumb. The thumb carries a highlight that moves with it.',
    'Snap to the nearest stop with cubic-bezier(.2,.88,.3,1.3), and swell the thumb slightly while it is held.',
    'Implement it as one role="slider" with aria-valuetext set to the level name.',
  ], 'On a dark surface the track must be lighter than the page, not the same grey.'),
  'long-press-react': ui([], [
    'Render a chat bubble as a button. Start a hold timer on pointer down, and cancel it when the pointer lifts early or moves more than a few pixels.',
    'When the timer completes, open a rounded reaction bar about 62px tall with 46px targets. Enter over .24s with cubic-bezier(.2,.85,.25,1.24), staggering the emoji.',
    'Measure the space first: put the bar above the bubble, or below if it would leave the viewport, and clamp it horizontally.',
    'On a pick, burst particles from the emoji in a fixed layer portalled to the body, then remove the layer when they finish.',
    'Leave the chosen reaction on the bubble as a small badge that can be changed.',
  ], 'A scroll that starts on the bubble must never open the bar.'),
  'liquid-message': ui(['lucide-react'], [
    'Build a glass composer at most 570px wide: an auto-growing text field, then a row with attachment triggers on the left and a round send button on the right.',
    'Give the triggers one shared highlight that slides between them over .34s with cubic-bezier(.18,.94,.28,1.08).',
    'Open each trigger as a popup group above the bar, rising over .28s. Hover previews it and click pins it.',
    'Show attachments as removable chips above the field, using object URLs that are revoked when the chip goes.',
    'Send on Enter and add a line on Shift+Enter. While onSend is pending the bar is busy; if it rejects, keep the text and show the error under the bar.',
  ], 'The send button is blue only when there is something to send, and the popups must fit a 320px screen.'),
  'glass-status': own('one three-tone set per state: slate draft, violet to do, amber in progress, blue in review, green completed, pink shipped', [], [
    'Build a pill 2em tall so everything scales from font-size, with a 1.42em glass orb on the left and the state name on the right.',
    'Give the orb a radial gradient, a top highlight, a shaded lower rim and a tight shadow so it reads as a bead of glass.',
    'Draw the face as SVG paths. Keep the same path commands in every state so CSS can tween the d attribute over .35s.',
    'Animate the pill width to the new label while colours change over .42s.',
    'Add the small touches: a blink every 4.3s, a side-to-side scan in review, an orbiting ring in progress, a sheen across the pill on hover.',
  ], 'A longer label must widen the pill smoothly, never clip the text.'),
  'dither-status': ui([], [
    'Draw a 14 × 14 cell glyph on a canvas. For each frame compute an intensity from 0 to 1 per cell, and light the cell when it beats the matching 4 × 4 Bayer threshold.',
    'Write one small intensity function per state: orbiting blobs for thinking, a spinning globe for searching, a scan line over text for reading, a drawn tick for verifying, a glitch for error.',
    'Use two inks, a solid one and a faint one, so shapes have depth without greys.',
    'Set the label beside it with a shimmer sweeping through the text every 2.4s and three dots stepping every 1.2s.',
    'Stop the loop and the shimmer in done and error, which are final.',
  ], 'Reserve the width of the dots so the label does not jitter as they step.'),
  'cat-badge': own('a soft tint and a darker ink per status: amber, blue, green, red, violet and grey', [], [
    'Draw the cat as an 18 × 14 pixel map with no outline: one flat silhouette, with the eyes, nose and mouth left empty so the pill shows through.',
    'Paint it on a canvas at a whole-number scale, so every sprite pixel is an exact square at any device pixel ratio.',
    'Describe each mood as a function of time that moves ears, eyes and mouth by whole pixels: blink, sleep, look around, wince, cheer.',
    'Run the sprite at 8 frames a second with one timer, and only while the badge is on screen.',
    'Map each status to a tone, a mood and a label, and let props override any of the three.',
  ], 'Put role="status" on the badge and hide the canvas from assistive technology; the label says it all.'),

  // ── Animated backgrounds ─────────────────────────────────────────────────
  'soft-aurora': own('sky blue #4DA3FF, deep blue #0071EB and violet #7A66FF ribbons over a near-black blue', [], [
    'Draw one full-canvas quad in raw WebGL and do all the work in the fragment shader.',
    'Build each ribbon from three nested sine waves, feeding one wave into the phase of the next so the edge never repeats visibly.',
    'Run time at about 0.15 speed. This should move like weather, not like a screensaver.',
    'Turn the wave into light with a wide smoothstep between 0.4 and 0.6, then layer the ribbons at low opacity.',
    'Fill the parent with an absolutely positioned canvas, and keep content above it with z-index.',
  ], 'Add a little noise at the end of the shader; wide dark gradients band without it.'),
  'particle-wave': own('blue points, rgb(29, 86, 207), fading with distance on a dark ground', [], [
    'Lay out a grid 40 rows deep with 18px spacing in 3D space, on a 2D canvas, with enough columns for the far row to run past both edges.',
    'Set each height to sin(i × 0.2 + t) × 30 + cos(j × 0.2 + t) × 30, so two waves cross and roll.',
    'Project with scale = 300 / (300 + z + 200), and use it for position, dot size and lift. Batch each row into one path.',
    'Fade each point with its depth so the far edge dissolves instead of stopping.',
    'Fill the parent, centre the grid, and keep it wide enough to run past both sides.',
  ], 'Recentre and rescale on resize; on a phone the grid must still cover the width.'),
  'hyperspeed-warp': own('white streaks on black', [], [
    'Keep 480 stars, each with a random x and y around the centre and a random depth z.',
    'Move every star towards the viewer by 9 units a frame. When it passes the camera or leaves the canvas, send it to the back.',
    'Project x and y by dividing by z, and draw a line from the last projected point to the new one, thicker as it nears.',
    'Do not clear the frame: paint black at 0.4 opacity over it, which leaves the motion-blurred tail.',
    'Fill the parent and keep the vanishing point in the centre.',
  ], 'When a star is recycled, reset its previous point too, or it draws a line across the whole canvas.'),
  'refracted-beams': own('three blues, rgb(29, 86, 207) to rgb(118, 151, 221), on #050508', [], [
    'Keep 15 beams on a 2D canvas, each with a random start, a length of 140 to 400px and a speed of 5 to 12px a frame, all falling at roughly 45°.',
    'Draw each beam as a tapered shape with a linear gradient running from blue at the head to transparent.',
    'Add a soft round glow at the head, and set globalCompositeOperation to "screen" so crossings brighten.',
    'Repaint the ground every frame, and respawn a beam above the top edge once its tail has left.',
    'Vary the delay before each respawn so the beams never fall in step.',
  ], 'Pause the loop with an IntersectionObserver when the canvas is off screen.'),
  'pixel-snow-background': own('white snow by default; the colour is a prop', [], [
    'Draw each flake once to a small offscreen sprite and stamp it, instead of drawing paths every frame.',
    'Use three depths. Far flakes are small, slow and faint; near ones are larger, faster and slightly soft. A few of the nearest are six-armed crystals that turn.',
    'Drift each flake on its own sine, then add a wind that rises and falls in gusts.',
    'Let the pointer push nearby flakes away with a force that fades with distance. They ease back into the wind.',
    'Collect a thin uneven drift along the bottom edge as flakes land, with a prop to turn it off.',
    'Scale the number of flakes with the area so a phone and a wide screen feel equally snowy.',
  ], 'Listen for the pointer on window, so the snow still reacts under the content placed over it.'),
  'gradient-wave-background': own('pale lilac crests, #E6DEF2, with violet edges, #7A6B9E, over near-black #0A0812; every colour is a prop', THREE, [
    'Render a full-screen quad with a fragment shader that draws three wave lines, each with its own phase, height and speed.',
    'Warp the coordinates with low-frequency noise first, so the lines bend like silk instead of repeating.',
    'Light each line with two exponential falloffs added together: a tight bright core and a wide soft halo.',
    'Add a bloom pass with strength and threshold as props, then apply exposure at the end.',
    'Expose the colours, speed, scale and ripple so it can be retuned without touching the shader.',
  ], 'Bloom is expensive: cap the pixel ratio and pause when the canvas is off screen.'),
  'pixel-cloud-background': own('warm white clouds, #FBF8F2, over a sky running from #3876BA to #8CBFE8; all three are props', THREE, [
    'Paint the sky as a vertical gradient between two colours in a full-screen fragment shader.',
    'Snap the coordinates to a coarse grid (pixelSize) before sampling anything, which is what makes the clouds chunky.',
    'Shape the clouds with billowed fractal noise, warped by a second noise, and drift them sideways slowly.',
    'Quantise the density into a few flat steps so each cloud has hard pixel edges.',
    'Shade them by sampling the density again a little towards the sun; where that is thicker, use the shadow tone.',
  ], 'Pixels must stay square at every aspect ratio, so build the grid from pixels and not from 0 to 1 coordinates.'),

  // ── Buttons ──────────────────────────────────────────────────────────────
  'gloss-button': ui([], [
    'Make a real button, about 220px wide with a full pill radius and white semibold text.',
    'Fill it with overlapping radial gradients in several blues, oversized, and drift their position over 6s, back and forth.',
    'Add the gloss as a pseudo-element across the top 46%: a white gradient fading to nothing, inset a little from the edge.',
    'Finish the edge with a bright inner line at the top, a dark inner line at the bottom and a soft blue shadow.',
    'Lift it slightly on hover and press it in on active, over .25s with cubic-bezier(.22,1,.36,1).',
  ], 'White text must keep a 4.5:1 contrast over the lightest part of the moving surface.'),
  'book-a-call-button': ui([], [
    'Make a 200 × 56px glass pill with overflow hidden. Every state lives inside it as an absolutely positioned layer.',
    'Rest on the label BOOK A CALL.',
    'On hover or focus, slide the label out and bring in two 36px avatars, theirs and a "You" badge, from opposite sides, with a plus between them.',
    'On click, call onBook at once and slide in "Let’s talk!" with an arrow. Hold it for 1.75s, then return.',
    'Move everything over .46s with cubic-bezier(.22,.8,.22,1), plus a small blur while layers cross.',
  ], 'Call onBook inside the click event itself, or the browser blocks the scheduling popup. Limit hover to devices with a real pointer.'),
  'copy-code-button': ui([], [
    'Make a glass tray, 66px tall and at most 356px wide, with the code on the left and a Copy pill on the right.',
    'Bring the code in one character at a time over .5s each with cubic-bezier(.18,.88,.25,1). Cap the total stagger so a long code still lands in about a second.',
    'Shrink the type with container query units once the code passes ten characters.',
    'Copy with navigator.clipboard, fall back to a hidden textarea with execCommand, and if both fail show a selected read-only field.',
    'Swap the pill to a blue drawn tick when it succeeds, and return after resetAfter milliseconds.',
  ], 'Give screen readers the code as one string and hide the per-character spans.'),
  'duration-book-call-button': ui([], [
    'Make a 50px tall pill with three phases: a label, a duration picker and a confirmation.',
    'Animate the shell width between phases over .51s with cubic-bezier(.22,.86,.23,1), crossfading the contents with a small blur.',
    'In the picker, place minus and plus on either side of the minutes, 15 to 120 in steps of 15, then a confirm button.',
    'Roll the number up or down in the direction of the change.',
    'While onBook is pending show a busy state. Draw a tick when it resolves; if it rejects or returns false, show an error with role="alert".',
  ], 'Move focus to the minutes when the picker opens and back to the button on Escape.'),
  'pill-hover': ui([], [
    'Make a tall dark pill link, 84px high on desktop, with a label and a round arrow on the right. Scale both with clamp() so it fits 320px.',
    'Stack the light as separate layers inside it: a blue glow behind a right-to-left mask, blurred refraction bands, one specular streak, fine SVG turbulence grain, and the rim.',
    'On hover or focus sweep the glow in from the right, send the streak across once over 1.1s, and drift the bands on an 8s loop.',
    'Run a bright edge along the border with a masked gradient, coming to rest on the right cap.',
    'Clip a sheen to the label text with a duplicated pseudo-element, swap the arrow, and lift the pill by 1px.',
    'Ease with cubic-bezier(.22,1,.36,1). Pressing scales it to 0.98 over 150ms.',
  ], 'Animate only opacity and transform on the light layers, and give focus-visible the same show as hover.'),

  // ── Toggles and pickers ──────────────────────────────────────────────────
  'emoji-board': ui(['lucide-react'], [
    'Make a panel at most 364px wide: a search field on top, a row of category tabs, then a scrolling grid of 38px cells.',
    'Store each emoji with its name and extra keywords, and match the search against all of them.',
    'Keep a Recent row in localStorage under a key that is a prop, and cope with storage being unavailable.',
    'Hold a hand emoji to open its skin tones in a small popover that enters over .18s. The chosen tone applies to every hand.',
    'Offer a wider grid with a toggle, animating the width over .28s with cubic-bezier(.22,1,.36,1).',
    'Mark the active category and the focused cell in blue; everything else stays neutral so the emoji carry the colour.',
  ], 'Arrow keys must move through the grid by row and column, and the panel must work in both themes.'),
  'liquid-color-picker': own('the full spectrum; the panel around it stays neutral', [], [
    'Size the panel from one width, at most 434px, and set everything inside in container query units.',
    'Draw the saturation and brightness pad as two gradients over the current hue, with a draggable dot.',
    'Draw the hue rail as a spectrum with a glass lens on it. The lens shows a magnified copy of the spectrum underneath, shifted to match its position.',
    'Stretch the lens along its direction of travel by the drag speed, then ease it back over .42s with cubic-bezier(.18,1.6,.35,1).',
    'Add a swatch, an editable hex field, a copy button that turns into a tick, and a row of presets.',
    'Raise the panel into place with a small requestAnimationFrame spring.',
  ], 'Keep the hue in state separately from the hex, or it is lost when the colour reaches grey or black.'),
  'theme-sweep-toggle': own('lime through mint to indigo going dark; teal through blue to violet going light. The switch itself turns blue', MOTION, [
    'Build the switch as a pill with a white knob on a spring (stiffness 520, damping 32, mass 0.7). The track turns blue when on.',
    'Change the theme inside document.startViewTransition, using flushSync so the new snapshot is the finished page.',
    'Turn off the default crossfade, and reveal the new view with a soft-edged mask that travels down the page over 1500ms with cubic-bezier(0.6,0,0.25,1).',
    'Draw a blurred band of colour along the mask edge, on a layer above both views, and derive its hue from how far down it has travelled.',
    'Give the knob its own view-transition-name so it keeps moving above the sweep.',
  ], 'With reduced motion, or without View Transitions, switch the theme at once.'),
  'dither-theme-toggle': own('lime through mint to indigo going dark; teal through blue to violet going light. The switch itself turns blue', MOTION, [
    'Build the switch as a pill with a white knob on a spring (stiffness 520, damping 32, mass 0.7). The track turns blue when on.',
    'Change the theme inside document.startViewTransition with flushSync, and turn off the default crossfade.',
    'Reveal the new view through a mask made of square cells, 8px by default. A cell opens when the sweep passes its ordered Bayer threshold, so the edge breaks up instead of blurring.',
    'Draw a coloured band ahead of the edge with the same cells, with its hue tied to its height on the page.',
    'Run the sweep for 1500ms with cubic-bezier(0.6,0,0.25,1), and give the knob its own view-transition-name.',
  ], 'Pre-render the mask frames before the sweep starts; building them during it drops frames.'),
  'liquid-boost': ui([], [
    'Start as a compact glass pill reading Boost, with a bolt and a number.',
    'On hover, focus or tap, widen it to at most 372px over .46s with cubic-bezier(.2,.95,.26,1.09), crossfading the label out and the slider in.',
    'Fill the track in blue up to a 55 × 38px lens that carries the bolt and the live value.',
    'Take pointer capture on the lens so a drag survives leaving the panel, and swell the lens while it is held.',
    'Show an estimate in minutes that updates with the value.',
  ], 'Use a real range input underneath: arrows step 1, Shift with an arrow steps 5, Escape closes.'),
  'dither-toggle': ui([], [
    'Draw the whole switch on one canvas: a wide pill track with a round knob.',
    'Build the icon on the knob from a 15 × 15 grid of dots whose size, not position, changes.',
    'For the sun, grow a disc of dots and eight spokes of three dots each. For the moon, slide a second circular shadow in from the upper right to bite out a crescent.',
    'Move the knob with an ease that has zero velocity at both ends, and run the icon on a slower clock so the dots are still settling after it lands.',
    'Crossfade the track between day and night along with the knob.',
    'Wrap the canvas in a real button with role="switch" and aria-checked.',
  ], 'Support both checked and defaultChecked, and size the canvas for the device pixel ratio.'),

  // ── Charts ───────────────────────────────────────────────────────────────
  'dot-plan-chart': ui([], [
    'Build a card with a 24px radius: a quiet title, a 36px semibold figure, and one line saying how far over or under plan it is.',
    'Measure the plot with a ResizeObserver and draw the SVG at real pixels, 272px tall, so text stays 11px at any width.',
    'Give every day a column of dots on a pitch of 6.5 to 9px. Light them in blue from the axis up to the value, strongest at the tip; leave the rest as a faint grid.',
    'Draw the plan across the whole range as a 1.5px dashed grey line, including days that have no reading yet.',
    'Put the reading in a pill above the marks that follows the pointer and stays inside the card. Dim the other columns while a day is read.',
    'Ease the values up from zero over .7s when the card arrives. Make the plot a role="slider" with arrows, Home, End and Escape.',
  ], 'The reading never covers the dots, and the axis labels never collide at any width.'),
  'area-chart': ui([], [
    'Build a card with a 24px radius: a quiet title, a 36px semibold figure, and one line giving the change from the period before.',
    'Measure the plot with a ResizeObserver and draw the SVG at real pixels, with solid hairline grid lines on round values.',
    'Draw the current series as a 2.5px blue monotone cubic line, and the period before as a 2px grey one.',
    'Fill under the blue line with a 6px pattern of small dots over a light wash, both masked by a gradient that fades towards the axis.',
    'On hover, move a hairline and two ringed markers to the nearest point over .16s, and show both values in a pill above the plot.',
    'Make the plot a role="slider" with arrows, Home, End and Escape, and add a visually hidden table of the data.',
  ], 'Use a monotone curve: a plain spline overshoots and shows values that never happened.'),
  'growth-chart': ui([], [
    'Build a card with a 24px radius: a quiet title, a 36px semibold figure, the difference from last year in words, and the metrics as segmented buttons.',
    'Draw this year as a 2.5px blue line and last year as a 2px grey one, both monotone, over solid hairline grid lines.',
    'Fill the area between the two lines with blue that strengthens from left to right, so the gap reads as the growth.',
    'When the metric changes, ease each point’s height as a share of the axis over .7s, so the lines glide even when the scale changes a hundredfold.',
    'Show the point being read in a pill above the plot, and return to the latest point when the pointer leaves.',
  ], 'Round the axis to clean steps such as 5K, 10K and 15K, and format the values through a prop.'),
  'glow-cash-chart': ui([], [
    'Build a card with a 24px radius: a quiet title, the signed net figure at 36px, the month it belongs to, and the ranges as segmented buttons.',
    'Draw each month as a pair on one shared scale: money in grows up from a zero line in blue, money out hangs below it in grey.',
    'Keep columns at most 30px wide, with 6px corners on the far end only and a 1px gap at the zero line.',
    'Light the month being read: a blurred blue copy behind the column and a thin white cap along its top edge. Drop the others to 36% opacity.',
    'With nothing hovered, read the month with the best net figure.',
    'Ease the columns out from zero over .7s, and between ranges.',
  ], 'Both directions share one scale, so equal amounts are always equal heights.'),
  'traffic-globe': ui([], [
    'Draw the globe on a canvas sized by a ResizeObserver, with the whole ball in view and room around it for the arcs.',
    'Once, build the land: walk a grid 1.9° apart, keep the points inside simplified coastline polygons, and store them as unit vectors.',
    'Each frame, rotate and project the points and skip the far side. Batch them into five paths by depth, from faint at the rim to solid in the middle.',
    'Shade the ball with an off-centre radial gradient and ring it with a thin blue atmosphere.',
    'Join the chosen city to the others with great-circle arcs lifted off the surface, with a light running along each. Hide the parts behind the ball.',
    'Turn it by dragging, keep the throw, then return to the chosen city and sway 16° either side of it. Let a tap on a pin choose it.',
  ], 'Compute the land points once. Testing coastlines every frame is what makes these slow. Stop drawing when it is off screen.'),

  // ── Cards and content ────────────────────────────────────────────────────
  'liquid-todo': ui([], [
    'Build a glass list with 54px rows, each a role="checkbox" with a 24px round tick.',
    'On a click, fill the circle in blue, draw the tick with stroke-dashoffset over .24s and send one ring outwards over .52s.',
    'Dim the text and draw a line through it, then wait settleDelay so the tick is seen.',
    'Reorder with FLIP: measure every row, change the order, set each row back with a transform, then release it with cubic-bezier(.22,.8,.2,1).',
    'Keep finished rows at the bottom in the order they were completed.',
  ], 'Ticking a second row while the first is moving must not make anything jump; measure from the current position.'),
  'dither-reveal': own('the image’s own colours; the mask is a neutral grey', [], [
    'Reserve the space with an aspect ratio, and lay a canvas exactly over the image.',
    'Compare the reveal progress with an 8 × 8 Bayer matrix for every cell, so cells clear in a scattered order.',
    'Reveal in two passes: first a two-tone proof of the picture in chunky cells, then the picture itself.',
    'Follow a progress prop when it is given; otherwise pace it over estimatedDuration and finish only once the image has decoded.',
    'Show a small caption in the corner while it runs, in a role="status".',
  ], 'Handle a failed image with a message in the frame, and remote images without CORS headers by skipping the proof.'),
  'liquid-faq': ui(['lucide-react'], [
    'Build a frosted panel at most 468px wide with five rows, 64px each: an icon, the question and a chevron.',
    'Open a row by animating grid-template-rows from 0fr to 1fr over .36s, so no height is measured.',
    'Lift the open row on a lit capsule, and fade the hairlines on either side of it.',
    'Preview a row after a short hover, and pin it on click so moving away does not close it.',
    'Turn the chevron with cubic-bezier(.24,.97,.32,1.16) and set it in blue when open.',
  ], 'Use real buttons with aria-expanded and aria-controls, and make closed answers unreachable by Tab.'),
  'health-stack': own('one accent per metric: red heart rate, green steps, violet sleep, blue hydration, amber respiration', [], [
    'Size the stack from one width, at most 504px and never taller than the screen, and set everything in container query units.',
    'Stack five cards. The front one is open with a chart; the others tuck behind it, each showing its title and a 12-point sparkline.',
    'Bring the next card forward on a vertical swipe or arrow key, moving top and height together over .55s with cubic-bezier(.55,0,.2,1).',
    'Draw the open chart as a line that draws itself over .68s or bars that grow, with a 7D and 30D switch.',
    'Optionally advance on a timer that pauses on hover, on focus and after any interaction.',
  ], 'Set touch-action so a vertical swipe moves the cards without trapping the page scroll outside them.'),
  'receipt-printer': ui(THREE, [
    'Simulate the paper as a cloth: a grid of 15 columns by at least 20 rows of points with Verlet integration, structural and bending constraints, and light gravity.',
    'Render it with a custom shader: off-white #F1F1F1 paper with fine grain, soft light from its curvature and a slight shadow in the folds.',
    'Print the receipt text to a canvas in a monospaced face and use it as the texture.',
    'Build the printer body over the top so the paper leaves from behind its slot. Feed one line at a time with a short pause and a tiny shake of the body.',
    'Let people drag the paper. A firm pull down tears it off along a serrated edge, and it flutters away.',
    'Blink the LED while it prints, then finish with a small burst of confetti.',
  ], 'Run the physics at a fixed time step, or the paper behaves differently on a 120Hz screen. Leave touch scrolling alone when there is no paper to drag.'),

  // ── Loaders ──────────────────────────────────────────────────────────────
  'glass-loader': own('two tones per shape, a near one and a far one', [], [
    'Paint the loader pixel by pixel into one canvas, sized for the device pixel ratio.',
    'Describe each shape (cloud, layers, signal, toggle, network, power, link, wifi, command) as a signed distance function of position and time.',
    'Use the distance for everything: a soft inside fill, a brighter rim, a glow just outside and a drop shadow offset below.',
    'Mix the two tones by depth inside the shape so it looks lit from behind.',
    'Limit it to 30 frames a second, and stop when it is off screen or the tab is hidden.',
  ], 'Every loop must be seamless: drive the motion from a phase that wraps from 1 to 0.'),
  'dither-loader': own('two flat tones per shape', [], [
    'Render into a canvas 44px square and scale it up with image-rendering: pixelated.',
    'Describe each shape (chip, terminal, code, database, pulse, matrix, download, binary, radar) as a signed distance function of position and time.',
    'Turn the distance into a brightness, and compare it with a 4 × 4 Bayer matrix to choose between the two tones or nothing.',
    'Snap the motion to whole pixels so shapes step rather than smear.',
    'Limit it to 30 frames a second, and stop when it is off screen or the tab is hidden.',
  ], 'Displayed sizes should be whole multiples of the canvas where possible, so the pixels stay even.'),

  // ── Search ───────────────────────────────────────────────────────────────
  'command-search': ui([], [
    'Start as a 50px pill with a search icon, a placeholder and a "/" key hint.',
    'Open it into a panel in place, animating the corner radius from 25px to 14px and the height from a ResizeObserver on the contents, with cubic-bezier(.2,.8,.2,1).',
    'With no query, list a few places to go. With one, show a "Search for …" row first, then projects, then tools.',
    'Debounce the project request, show skeleton rows while it is pending and ignore answers that arrive out of order.',
    'Keep one highlighted row, shared by the arrow keys and the pointer, wrapping at both ends.',
  ], 'Use the combobox pattern with aria-activedescendant. "/" must not fire while someone is typing in another field.'),
  'animated-search-demo': ui(MOTION_ICONS, [
    'Start as a 64px circle holding only a magnifier.',
    'On hover, focus or Cmd/Ctrl+K, spring the width to its container, at most 420px (stiffness 300, damping 20).',
    'Bring in the placeholder and the ⌘K badge just after the width starts to move.',
    'Keep the input mounted while it is closed, so focusing it is what opens it.',
    'Close when the pointer leaves, but only if it is empty and unfocused. Escape clears, then closes.',
  ], 'Show a blue focus ring on the capsule, and size it from the parent so it fits a phone.'),

  // ── Navigation ───────────────────────────────────────────────────────────
  'liquid-glass-nav': ui(['lucide-react'], [
    'Make a floating pill of 44px round buttons, with a hairline before the theme switch at the end.',
    'Build the glass with backdrop-filter and an SVG displacement map shaped to the pill, so what passes behind bends at the rim. Fall back to a plain blur where that is unsupported.',
    'Light the rim: bright above, dim below, and softer in dark mode.',
    'Slide one raised disc to the active button with cubic-bezier(0.3,1.3,0.5,1), and turn that icon blue.',
    'Name each button in a small tooltip on hover and on keyboard focus.',
  ], 'Regenerate the displacement map when the pill changes size, and mark the active link with aria-current.'),
  'expanding-nav': ui(MOTION_ICONS, [
    'Lay out a row of pills that show only their icon.',
    'Give the active pill room for its label, using layout animation on a spring that does not overshoot, so its neighbours slide aside.',
    'Bring the label in after the pill starts to open: .55s, .08s delay, from a 6px blur and a small offset.',
    'Fade the old label out faster than the new one arrives.',
    'Mark the active pill with a raised surface and a blue icon.',
  ], 'Give every pill an aria-label, since most labels are hidden, and make sure the row fits 320px with the longest label open.'),
  'reading-progress-pill': ui([], [
    'Float a glass pill over the article with a small progress ring and a label.',
    'Read progress from the scroll position in a requestAnimationFrame, and draw it with stroke-dashoffset in blue.',
    'Collect the headings from the content. The label is the last one above a reading line near the top.',
    'Crossfade the label when it changes, and animate the pill width to fit it.',
    'On click, scroll back to the top, smoothly unless reduced motion is on.',
  ], 'It must work both for the page and for a scrolling element passed as a ref, and must not divide by zero when nothing scrolls.'),
  'pill-expand-navbar': ui(MOTION_ICONS, [
    'Build a dark rounded bar with five tabs that show only their icon.',
    'Open the tab under the pointer, or the current one when nothing is hovered, on a spring (stiffness 220, damping 24).',
    'Fade the label in over .25s after a .1s delay, and out in .1s, so text never overlaps its neighbours.',
    'Mark the current tab with a filled blue pill and white text; hovered tabs get a lighter surface.',
    'Animate the width with layout animation so the others move aside together.',
  ], 'Touch has no hover: there a tap selects and opens at once. The bar must fit 320px with a tab open.'),
  'share-sheet-toolbar': ui(MOTION_ICONS, [
    'Build a pill toolbar with five actions: send, delete, share, invite and save. Hide the labels on narrow screens.',
    'Give every action a small popover with its own two or three choices, floating above the bar.',
    'Use one popover that moves between buttons on a spring (stiffness 420, damping 34), with an arrow pointing at its owner.',
    'Bring the choices in with a .035s stagger.',
    'Allow a short delay before closing, so the pointer can cross the gap.',
  ], 'Align the first and last popovers to the bar’s ends so none leaves the screen, and open them on tap and focus as well as hover.'),
  'glass-stretch-nav': ui(MOTION_ICONS, [
    'Build a moulded dock: a pill of four icons, with a round plus button beside it. Shape it with paired inner and outer shadows.',
    'Raise the active icon on one lozenge that travels between icons on a spring (stiffness 320, damping 30, mass 0.9).',
    'When plus is pressed, replace the bar with a panel of six labelled actions, three by two, growing from the same spot.',
    'Bring the tiles in on a short stagger with cubic-bezier(0.23,1,0.32,1), and turn the plus 45° into a close.',
    'Put the surfaces in CSS variables so light and dark share one structure.',
  ], 'Escape and a click outside close the panel, and focus returns to the plus button.'),
  'dark-mode-mobile-navbar': ui(MOTION_ICONS, [
    'Build a floating capsule of five round icon buttons, each at least 44px.',
    'Put the current item on one solid disc that springs between buttons (stiffness 500, damping 30) as a shared element.',
    'Flip the icon to its light treatment as the disc arrives under it.',
    'Make the last button switch the theme, rotating the sun out and the moon in.',
    'Give the capsule a soft shadow in light mode and a hairline border in dark.',
  ], 'Keep clear of the phone’s home indicator with env(safe-area-inset-bottom).'),
  'glass-action-dock': ui(MOTION_ICONS, [
    'Build a dark blurred-glass pill with six round icon buttons, two carrying a small blue notification dot.',
    'Share one circular highlight across the dock, sliding under the hovered icon on a spring (stiffness 420, damping 38, mass 0.7).',
    'Share one tooltip above it that travels on the same spring, crossfading its text.',
    'Fade both out together when the pointer leaves the dock, not between icons.',
    'Follow keyboard focus in the same way as the pointer.',
  ], 'Include the notification in the button’s accessible name, and let icons shrink so six fit a 320px screen.'),
  'skeleton-nav-reveal': ui(MOTION_ICONS, [
    'Build a nav with four pill placeholders of different widths instead of labels.',
    'Sweep one soft light band through all four on a loop, in step, as a loading skeleton does.',
    'On hover or focus, float a pill above the placeholder with its icon and label.',
    'Use one shared tooltip that travels between placeholders on a spring (stiffness 420, damping 38, mass 0.7).',
    'Mark the current destination with a blue bar.',
  ], 'The placeholders are real buttons with real names, and must be visible against the page in both themes.'),
  'agent-thinking': ui([], [
    'Render a status flex row with one indicator variant (3x3 wave dot grid, 3x3 orbiting dot grid, staggered 4-point SVG stars, or pathLength-normalized infinity comet).',
    'Pair it with a shimmering text label using a sweeping linear-gradient background clipped to text.',
    'Add a tabular-nums elapsed timer ticking every 100ms from mount.',
  ], 'Stop all timers/animations and restore solid text color under prefers-reduced-motion.'),
  'composer-loader': ui([], [
    'Wrap children inside a pill container with a ResizeObserver measuring its width and height.',
    'Render three layered SVG rounded rects normalized with pathLength="100" using a horizontal blue/ink linear gradient and SVG-native feGaussianBlur filters.',
    'Animate stroke-dashoffset continuously around the perimeter and fade opacity smoothly over 420ms when toggling active.',
  ], 'Use SVG-native feGaussianBlur rather than CSS filter so Safari renders the bloom softly.'),
  'agent-stream-log': ui(MOTION_ICONS, [
    'Draw a 1px vertical timeline rule down the left side of an ordered list.',
    'Schedule progressive step reveals with setTimeout and animate each item in with opacity and a subtle 6px upward slide.',
    'Render a spinning border ring icon on the active step and swap to a crisp checkmark once the next step begins.',
  ], 'Resolve all steps immediately when prefers-reduced-motion is enabled.'),
  'segmented-control': ui([], [
    'Build a role="radiogroup" container with buttons using role="radio" and aria-checked.',
    'Measure the active button offsetLeft and offsetWidth with ResizeObserver in useLayoutEffect.',
    'Slide a single absolute thumb element using CSS transform translate3d and width transition, supporting ArrowLeft, ArrowRight, Home, and End keys.',
  ], 'Use roving tabIndex so keyboard focus lands directly on the selected segment.'),
  'otp-pin-input': ui(MOTION, [
    'Render a row of single-character numeric inputs with inputMode="numeric" and autoComplete="one-time-code" on the first slot.',
    'On change, strip non-digits, fill consecutive slots, invoke onComplete when full, and advance focus.',
    'Handle Backspace on empty slots, Left/Right arrows, and multi-digit clipboard paste.',
  ], 'Pulse the entered slot briefly with scale without shifting sibling widths.'),
  'spotlight-cards': ui(MOTION, [
    'Track pointer coordinates relative to each card with getBoundingClientRect().',
    'Render an absolute overlay with a 240px radial-gradient centered on the pointer using translucent blue accent.',
    'Pair with an inset 1px accent ring overlay that fades in on hover without altering card geometry.',
  ], 'Keep pointer-events-none on both overlay layers so inner buttons and links stay clickable.'),
  'animated-beam': ui(MOTION, [
    'Draw a subtle static quadratic Bezier SVG path connecting start and end points.',
    'Overlay a second path stroked with a linearGradient whose x1/x2 animate continuously across the path with Framer Motion.',
    'Stagger delays across sibling beams so pulses flow organically toward the central hub.',
  ], 'Keep overflow-visible on the SVG and pointer-events-none so nodes stay interactive.'),
  'infinite-marquee': ui([], [
    'Duplicate the children track side by side inside a flex container with overflow-hidden and soft horizontal mask gradients.',
    'Animate translate3d(0,0,0) to translate3d(-100%,0,0) infinitely with linear timing.',
    'Pause animation-play-state on group hover and disable animation under prefers-reduced-motion.',
  ], 'Include matching right padding equal to gap so the seam between duplicated tracks is invisible.'),
  'scramble-text': ui([], [
    'On hover, focus, or click, run a requestAnimationFrame loop over ~420ms+ locking characters left-to-right.',
    'Replace unlocked non-space characters with random alphanumeric glyphs on each frame.',
    'Cancel pending animation frames on unmount and resolve immediately under prefers-reduced-motion.',
  ], 'Use a monospace face or tabular advance so character widths do not jitter while scrambling.'),
  'rolling-counter': ui(MOTION, [
    'Split the integer into digit characters and render one overflow-hidden vertical column (height 1.15em) per digit.',
    'Stack digits 0 through 9 inside each column and animate y to -(digit * 10)% with a Framer Motion spring.',
    'Expose the full formatted value via aria-label on the wrapper.',
  ], 'Use tabular-nums so sibling columns never shift horizontally while rolling.'),
  'shimmer-button': ui(MOTION, [
    'Build a rounded-full pill button with specular top inner highlight and subtle shadow.',
    'Add an absolute skewed translucent white sheen band swept from -120% to 220% via transform translate3d keyframes.',
    'Add subtle hover lift and spring tap scale, disabling the sheen loop under prefers-reduced-motion.',
  ], 'Use overflow-hidden on the button so the skewed sheen clips crisply to the pill border.'),
  'flip-countdown': ui(MOTION, [
    'Render three fixed-width rounded digit boxes with a 1px horizontal divider across the center.',
    'Wrap each padded two-digit value in AnimatePresence mode="popLayout" rotating along rotateX from -75deg to 0deg and exiting to 75deg.',
    'Tick down every 1000ms while running and keep tabular-nums on the digits.',
  ], 'Set transformPerspective on the animated span so the flip reads in real depth.'),
  'tilt-card': ui(MOTION, [
    'Track normalized pointer position (0..1) in two Framer Motion values and smooth them with useSpring.',
    'Map smoothed coordinates to rotateY and rotateX inside a parent with perspective: 900.',
    'Layer a radial-gradient glare overlay following the smoothed pointer position that fades in on hover.',
  ], 'Reset motion values back to 0.5 on pointer leave so the card returns flat smoothly.'),
  'noise-effect': ui([], [
    'Size a 2D canvas to a small buffer (160x100) and fill it with randomized equal-RGB grayscale ImageData.',
    'Scale the canvas to fill its positioned container with imageRendering: pixelated and low opacity.',
    'Redraw on a configurable interval and draw a single static frame under prefers-reduced-motion.',
  ], 'Keep pointer-events-none on the canvas so underlying interactive elements remain clickable.'),
  'dot-grid-blocks': ui([], [
    'Render a responsive 12x6 CSS grid of square rounded tiles.',
    'On pointer enter, store the tile index and timestamp in a Map, highlighting background and border with --component-accent and scaling to 0.92.',
    'Clear each tile after ~560ms only if no newer timestamp overwrote it.',
  ], 'Transition background-color, border-color, and transform over 500ms ease-out for a silky trail.'),
  'magnetic-button': ui(MOTION, [
    'Measure pointer offset from the button center on pointer move and scale it by strength (0.28).',
    'Feed the offsets into Framer Motion springs (stiffness 280, damping 20, mass 0.5).',
    'Reset both motion values to 0 on pointer leave and add a subtle tap scale.',
  ], 'Do not shift layout flow; drive the tether strictly with transform x/y.'),
  'border-beam-button': ui(MOTION, [
    'Wrap an inner pill surface inside an overflow-hidden button with 1.5px padding.',
    'Place an oversized absolute conic-gradient span behind it rotating continuously 360deg.',
    'Set the conic gradient mostly transparent with a crisp wedge of --component-accent.',
  ], 'Disable rotation under prefers-reduced-motion while keeping a faint border accent.'),
  'cursor-trail': ui(MOTION, [
    'Throttle pointermove events (~24ms and >=10px travel) inside a relative stage container.',
    'Append a dot descriptor capped to ~14 active dots, alternating ink and --component-accent.',
    'Animate each dot from scale 0.4 / opacity 0.9 to scale 1.4 / opacity 0 and remove it after 620ms.',
  ], 'Mark dots pointer-events-none and aria-hidden so they never block events or assistive tech.'),
  'clip-path-reveal': ui(MOTION, [
    'Define four CSS clip-path presets (iris circle, diagonal polygon, vertical split inset, and horizontal slide inset).',
    'Key the motion.div by preset and replayKey so switching or replaying restarts the transition.',
    'Animate clipPath and slight opacity lift over 0.7s ease-out.',
  ], 'Wrap the animated element in an overflow-hidden parent so rounded corners clip cleanly.'),
  'timeline-reveal': ui(MOTION, [
    'Draw a 2px vertical track line and an overlaid --component-accent bar with origin-top.',
    'Animate scaleY of the accent bar to activeIndex / (events.length - 1) using a spring.',
    'Render each milestone as a full-width button with a dot indicator reflecting reached and current states.',
  ], 'Animate scaleY instead of height to avoid layout thrashing on each click.'),
  'blur-vignette': ui([], [
    'Layer an absolute bottom overlay with backdrop-filter: blur(Npx).',
    'Apply a vertical linear-gradient mask from transparent at the top to solid black near the bottom so the blur fades smoothly.',
    'Place foreground caption text above the blur layer at a higher z-index.',
  ], 'Include both maskImage and WebkitMaskImage plus WebkitBackdropFilter for Safari support.'),
  'webgl2-glass-lens': ui([], [
    'Render crisp monochrome typography and a reference grid to an offscreen 2D canvas and upload it to a WebGL2 texture.',
    'Draw a fullscreen triangle from gl_VertexID and compute a circular glass dome SDF with velocity stretch and low-order sine wobble.',
    'Bend texture coordinates outward near the rim, sample a 5-tap frosted kernel, add Fresnel specular edge lighting, and displace coordinates with decaying click ripple wave packets.',
  ], 'Delete texture, program, and shaders on unmount and keep the animation loop honoring prefers-reduced-motion.'),
  'liquid-glass-card': ui(MOTION, [
    'Attach an inline hidden SVG filter combining feTurbulence, feGaussianBlur, and feDisplacementMap.',
    'Apply backdrop-filter: blur() url(#filterId) over a translucent neutral gradient with crisp inset specular highlights.',
    'Track pointer drag deltas with setPointerCapture and animate position with a soft Framer Motion spring.',
  ], 'Use a unique React useId() for each filter id so multiple cards never collide.'),
  'liquid-slide-confirm': ui([...MOTION, 'lucide-react'], [
    'Build a rounded track containing a spring-driven thumb (role="slider"), progressive background fill, and fading prompt label.',
    'On pointer release, confirm if travel exceeds 82%; otherwise spring smoothly back to zero.',
    'Support keyboard confirmation (Enter/Space/ArrowRight) and a Reset button.',
  ], 'Set touch-action: none on the thumb so horizontal dragging works reliably on touch screens.'),
  'shader-mesh-gradient': ui(THREE, [
    'Create a subdivided Three.js PlaneGeometry rendered with a custom ShaderMaterial.',
    'Displace vertex z positions with layered sine and cosine waves driven by uTime, uSpeed, uStrength, and uDensity.',
    'Map normalized height to a pure monochrome ramp and softly blend a single Flawik blue uniform wave.',
  ], 'Dispose geometry, material, and WebGLRenderer on unmount and attach a ResizeObserver.'),
  'morphing-dialog': ui([...MOTION, 'lucide-react'], [
    'Assign matching Framer Motion layoutId values to the trigger card, title, subtitle, and expanded dialog panel.',
    'Render the expanded dialog over a blurred dimmed backdrop inside AnimatePresence.',
    'Close on Escape key, backdrop click, or the close button.',
  ], 'Set duration: 0 on transitions when useReducedMotion() returns true.'),
  'image-comparison': ui(['lucide-react'], [
    'Stack the right view behind the left view inside a relative overflow-hidden container.',
    'Mask the left view with CSS clipPath: inset(0 ${100 - percent}% 0 0).',
    'Move a divider line and accessible slider handle via pointer capture and ArrowLeft/ArrowRight keys.',
  ], 'Clamp percentage between 4% and 96% so the handle stays grabbable at both edges.'),
  'magnetic-dock': ui([...MOTION, 'lucide-react'], [
    'Track pointer clientX in a Framer Motion MotionValue across the dock container, resetting to Infinity on leave.',
    'Compute each button distance from the pointer, map [-120, 0, 120] to [44, 68, 44] px, and smooth with a tight spring.',
    'Show a tooltip label on hover/focus and an active --component-accent indicator.',
  ], 'Use aria-pressed on each icon button and visible :focus-visible outlines.'),
  'animated-icon-pack': ui(MOTION, [
    'Render a responsive grid of icon buttons where each SVG uses Framer Motion variants tailored to its metaphor.',
    'Play each icon animation on hover, focus, or click with transformOrigin anchored to its natural pivot.',
    'Respect prefers-reduced-motion by disabling animation variants.',
  ], 'Pin the active selection border with --component-accent for clear keyboard and pointer feedback.'),
  'glass-button': ui(MOTION, ['Build a pill button with backdrop-blur, inset specular highlight, and spring hover/tap scaling in glass, accent, subtle, and icon variants.'], 'Keep visible :focus-visible outline using --component-accent.'),
  'glass-button-group': ui(MOTION, ['Wrap action buttons in a translucent pill container with a shared layoutId highlight lens gliding on hover and snapping to active.'], 'Use aria-pressed on each button.'),
  'glass-action-button': ui([...MOTION, 'lucide-react'], ['Pair a main pill with a detached circular arrow button that animates width to 0 and merges during loading before settling on a checkmark.'], 'Clear timers on unmount.'),
  'glass-switch': ui(MOTION, ['Render a role="switch" pill track with a spring-positioned white knob that widens slightly while pressed.'], 'Use --component-accent-fill for the checked track.'),
  'glass-checkbox': ui(MOTION, ['Animate an SVG checkmark pathLength between 0 and 1 inside a frosted square box, supporting mixed indeterminate state.'], 'Use role="checkbox" with aria-checked.'),
  'glass-slider': ui([], ['Overlay a transparent native range input over a recessed rounded track, accent fill bar, and elevated white thumb.'], 'Preserve keyboard arrow-key navigation natively.'),
  'glass-input': ui([], ['Style a frosted input/textarea with dynamic focus border, soft blue glow halo, and live character counter.'], 'Ensure accessible label wrapping.'),
  'glass-search': ui([...MOTION, 'lucide-react'], ['Build a rounded search pill with animated clear control and filtered dropdown listbox below.'], 'Handle blur selection via onMouseDown preventDefault.'),
  'glass-select': ui([...MOTION, 'lucide-react'], ['Create an accessible listbox trigger with rotating chevron and spring-animated frosted popover options.'], 'Mark selected option with aria-selected and checkmark.'),
  'glass-segmented': ui(MOTION, ['Use Framer Motion layoutId to glide a raised neutral thumb capsule between tab buttons inside a sunken pill track.'], 'Set role="tablist" and aria-selected.'),
  'glass-rating': ui([...MOTION, 'lucide-react'], ['Track hover and committed star values separately inside a frosted pill, coloring filled stars with --component-accent.'], 'Provide aria-label per star button.'),
  'glass-tabs': ui(MOTION, ['Slide a blue active pill across tab buttons via layoutId and cross-fade tab content with AnimatePresence.'], 'Keep minimum panel height stable to avoid jump.'),
  'glass-tab-bar': ui(MOTION, ['Render a floating glass bottom navigation bar with icon+label tabs and a shared layoutId raised highlight pill.'], 'Set aria-current="page" on the active tab.'),
  'glass-accordion': ui([...MOTION, 'lucide-react'], ['Transition each row from rounded-full pill to rounded-[24px] card while animating height/opacity with AnimatePresence.'], 'Rotate the plus icon 45deg when expanded.'),
  'glass-breadcrumbs': ui(['lucide-react'], ['Display path segments separated by chevrons inside a frosted pill, highlighting the current segment with elevated neutral fill.'], 'Set aria-current="page" on the last segment.'),
  'glass-pagination': ui([...MOTION, 'lucide-react'], ['Animate the active page indicator pill with layoutId between previous/next arrow controls.'], 'Disable arrows cleanly at page bounds.'),
  'glass-dialog': ui([...MOTION, 'lucide-react'], ['Center a frosted modal over a blurred scrim inside AnimatePresence with spring entrance and Escape key dismissal.'], 'Set role="dialog" and aria-modal="true".'),
  'glass-toast': ui([...MOTION, 'lucide-react'], ['Stack glass notification cards inside AnimatePresence with layout reflow, spring entry, and per-toast dismiss buttons.'], 'Use role="status" aria-live="polite".'),
  'glass-tooltip': ui(MOTION, ['Show a frosted floating tooltip pill above or below the trigger on hover and focus with spring scale transition.'], 'Mark tooltip pointer-events-none.'),
  'glass-counter': ui(MOTION, ['Split integer digits and animate each digit slot vertically with AnimatePresence popLayout.'], 'Use tabular-nums monospace figures.'),
  'glass-carousel': ui([...MOTION, 'lucide-react'], ['Position slide cards around the active index using perspective, x offset, scale, rotateY, and opacity driven by springs.'], 'Support Left/Right keyboard arrows and dot buttons.'),
  'glass-badge': ui(['lucide-react'], ['Render frosted pill chips with optional click selection (blue accent) and removable × icon button.'], 'Include descriptive aria-label on remove button.'),
  'glass-gauge': ui([], ['Draw an SVG circle using strokeDasharray and strokeDashoffset driven by percentage inside a glass card.'], 'Rotate SVG -90deg so progress starts at 12 o’clock.'),
  'glass-date-reel': ui([], ['Display Month, Day, and Year columns behind a central optical highlight band with clickable prev/next rows.'], 'Use tabular-nums alignment across columns.'),
  'glass-popover': ui(MOTION, ['Anchor a spring-animated frosted menu panel beneath a pill trigger with role="menu" and role="menuitem" rows.'], 'Close menu immediately upon item selection.'),
  'glass-alert': ui(['lucide-react'], ['Build a rounded frosted banner with leading icon, title, description, and optional dismiss control.'], 'Use role="status" or role="alert".'),
  'glass-avatar': ui([], ['Render circular glass frames with inset highlight and optional blue status dot, plus an overlapping stack.'], 'Match ring border to the surrounding surface.'),
  'glass-drawer': ui([...MOTION, 'lucide-react'], ['Slide an inset rounded glass aside from the viewport edge over a blurred scrim with Escape dismissal.'], 'Set role="dialog" aria-modal="true".'),
  'glass-list': ui(['lucide-react'], ['Stack full-width button rows separated by hairline dividers inside a frosted rounded container.'], 'Keep clear keyboard focus outlines.'),
  'glass-progress': ui([], ['Animate an inner bar strictly via transform: scaleX() with origin-left inside a rounded progressbar track.'], 'Set aria-valuenow accurately.'),
  'glass-radio': ui(MOTION, ['Render role="radio" rows with a spring-scaled inner blue dot.'], 'Use role="radiogroup" on the container.'),
  'glass-skeleton': ui([], ['Layer neutral rounded skeleton bars using animate-pulse and motion-reduce:animate-none.'], 'Mark decorative wrappers aria-hidden.'),
  'glass-table': ui([], ['Wrap a clean border-collapse table inside an overflow-x-auto frosted rounded frame.'], 'Use hairline row dividers.'),
  'glass-divider': ui([], ['Join gradient horizontal rules around an optional centered pill label.'], 'Set role="separator".'),
  'glass-textarea': ui([], ['Style a frosted resizable textarea with dynamic blue focus ring and character count.'], 'Pair with an explicit label element.'),
  'fluted-glass': ui([], ['Overlay repeating linear-gradient vertical refraction bands and light blur over high-contrast typography.'], 'Let users tune rib width live.'),
  'text-loop': ui(MOTION, ['Cycle phrases on an interval inside AnimatePresence popLayout with vertical y slide.'], 'Disable auto-cycling under prefers-reduced-motion.'),
  'text-morph': ui(MOTION, ['Key repeated letters deterministically with shared layoutId so matching characters glide to new slots.'], 'Keep aria-label set to the full phrase.'),
  'text-roll': ui(MOTION, ['Rotate each letter span from rotateX 90deg to 0deg with staggered delay.'], 'Preserve spaces via non-breaking space.'),
  'text-shimmer': ui([], ['Animate background-position across a linear-gradient clipped to text.'], 'Fall back to solid --text-primary under reduced motion.'),
  'spinning-text': ui([], ['Position characters around a circle via rotate + translateY and spin the parent ring slowly.'], 'Respect prefers-reduced-motion.'),
  'border-trail': ui([], ['Spin a conic-gradient beam behind a card surface padded by 1.5px.'], 'Use only --component-accent for the beam.'),
  'glow-effect': ui([], ['Layer a blurred breathing radial-gradient halo behind a bordered card.'], 'Honor reduced motion.'),
  'animated-group': ui(MOTION, ['Stagger child entrances with Framer Motion variants supporting slide, scale, blur, and fade.'], 'Skip stagger when reduced motion is active.'),
  'transition-panel': ui(MOTION, ['Cross-fade keyed panel elements with subtle blur and vertical shift inside AnimatePresence.'], 'Keep transitions crisp under 250ms.'),
  'dynamic-toolbar': ui([...MOTION, 'lucide-react'], ['Morph a floating pill toolbar between icon actions and an inline search input via layout animation.'], 'Focus the input when opened.'),
  'orbiting-circles': ui([], ['Counter-rotate absolute icon badges around concentric dashed circles so icons remain upright.'], 'Freeze animation under reduced motion.'),
  'meteors': ui([], ['Translate rotated hairline gradient streaks diagonally with staggered delays.'], 'Keep pointer-events-none.'),
  'flickering-grid': ui([], ['Draw a responsive DPR-scaled canvas square grid updating random alphas on a calm interval.'], 'Freeze draws under reduced motion.'),
  'retro-grid': ui([], ['Scroll a repeated CSS line grid inside a perspective-rotated container with gradient edge fade.'], 'Respect reduced motion.'),
  'ripple-field': ui([], ['Stack concentric centered rings with decaying opacity and staggered gentle scale pulse.'], 'Mark decorative wrapper aria-hidden.'),
  'typing-animation': ui([], ['Slice text incrementally on an interval with a blinking caret span.'], 'Show full text immediately under reduced motion.'),
  'word-rotate': ui(MOTION, ['Swap hero words vertically inside AnimatePresence mode="wait".'], 'Respect reduced motion.'),
  'avatar-circles': ui([], ['Overlap rounded avatar badges using negative horizontal spacing and surface-matched borders.'], 'Append an overflow count pill.'),
  'bento-grid': ui(['lucide-react'], ['Arrange cards in a responsive 2/3-column grid where hero tiles span two columns.'], 'Subtle hover arrow shift.'),
  'file-tree': ui(['lucide-react'], ['Recursively render collapsible folder buttons and selectable file leaves indented by depth.'], 'Track expanded folder state locally.'),
  'dynamic-island': ui([...MOTION, 'lucide-react'], ['Animate a dark rounded pill between compact, activity, and action states using Framer Motion layout.'], 'Use AnimatePresence mode="wait".'),
  'choice-poll': ui([...MOTION, 'lucide-react'], ['Animate horizontal scaleX vote bars behind poll option buttons after selection.'], 'Update vote counts immutably.'),
  'sortable-list': ui([...MOTION, 'lucide-react'], ['Reorder list items with accessible Up/Down buttons inside Framer Motion layout items.'], 'Disable bounds buttons cleanly.'),
  'lightboard': ui([], ['Render a CSS grid of circular LED buttons supporting click and pointer-drag painting.'], 'Include a Clear board control.'),
  'prompt-composer': ui(['lucide-react'], ['Build a rounded textarea composer with mode toggle pill, attach action, and Enter-to-send handler.'], 'Disable Send when blank.'),
  'pulsating-button': ui([], ['Emit a scaling opacity-fade halo behind a rounded accent button.'], 'Respect reduced motion.'),
  'animated-list': ui(MOTION, ['Prepend items inside AnimatePresence with Framer Motion layout reflow.'], 'Cap visible rows for tidy height.'),
  'hold-button': ui(['lucide-react'], ['Fill a scaleX progress overlay over holdMs before firing confirmation; cancel cleanly on early release.'], 'Clear timers on unmount.'),
  'undo-button': ui(['lucide-react'], ['Swap the primary action into a 5-second countdown Undo pill before committing.'], 'Clear interval cleanly.'),
  'save-button': ui([...MOTION, 'lucide-react'], ['Animate button content through idle, saving spinner, and saved check states.'], 'Use AnimatePresence mode="wait".'),
  'signature-pad': ui(['lucide-react'], ['Capture pointer strokes directly onto an HTML5 Canvas with theme-aware ink and Clear button.'], 'Set touch-action: none.'),
  'detent-dial': ui([], ['Render radial ticks around a rotating role="slider" knob advancing on click or arrow keys.'], 'Keep angle mapped cleanly to min/max.'),
  'spoiler-text': ui([], ['Toggle CSS blur filter and background highlight on click or keyboard activation.'], 'Use aria-expanded.'),
  'card-stack': ui(MOTION, ['Offset stacked cards vertically and by scale; cycling moves the front item to the tail.'], 'Keep only the front card interactive.'),
  'card-flip': ui(MOTION, ['Flip a preserve-3d container 180deg on Y axis between two backface-hidden faces.'], 'Respect reduced motion.'),
  'kanban-board': ui(['lucide-react'], ['Render three columns filtering tasks by status; clicking advances a card to the next column.'], 'Show live per-column counts.'),
  'contribution-graph': ui([], ['Draw a 7-row flow-col grid colored strictly with neutral and --component-accent opacity steps.'], 'Show hover day/level readout.'),
  'mini-calendar': ui(['lucide-react'], ['Display a 7-day interactive pill strip with week stepper arrows and active blue highlight.'], 'Use tabular-nums dates.'),
  'qr-code-card': ui([], ['Generate a deterministic 21×21 matrix with standard finder corners inside a crisp white card.'], 'Provide descriptive aria-label.'),
  'dropzone': ui(['lucide-react'], ['Wrap a hidden file input in a drag-and-drop dashed label listing queued filenames.'], 'Highlight border with --component-accent on dragover.'),
  'choicebox': ui(['lucide-react'], ['Build card-style role="radio" rows with blue selection border and checkmark badge.'], 'Wrap in role="radiogroup".'),
  'tag-picker': ui(['lucide-react'], ['Split tags into active removable pills and available addable pills.'], 'Update arrays immutably.'),
  'shooting-stars': ui(MOTION, ['Scatter tiny star dots and animate rotated gradient streaks across a dark backdrop.'], 'Respect reduced motion.'),
  'ai-tool-approval': ui(['lucide-react'], ['Render tool name, parameter summary, and explicit Approve/Deny controls transitioning to status.'], 'Provide a Reset button.'),
  'agent-ring': ui(MOTION, ['Rotate a masked conic-gradient ring around a gently pulsing inner circle.'], 'Honor reduced motion.'),
  'voice-bloom': ui(MOTION, ['Animate vertical equalizer bars with staggered scaleY reverse loops inside a pill container.'], 'Stop loops when muted or under reduced motion.'),
  'ai-citations': ui(['lucide-react'], ['Link inline numbered chips to a live source detail card below the paragraph.'], 'Mark active chip aria-pressed.'),
  'docs-callout': ui(['lucide-react'], ['Style an aside note with left 3px --component-accent rule and icon.'], 'Keep high text contrast.'),
  'docs-steps': ui([], ['Connect numbered circular step badges with a vertical hairline rail.'], 'Hide line after the last item.'),
  'docs-type-table': ui([], ['Display prop name, TypeScript type, and default value in a clean scrollable table.'], 'Use monospace for code columns.'),
  'pricing-toggle': ui(MOTION, ['Toggle Monthly/Yearly with a layoutId pill thumb inside a clean pricing card.'], 'Use tabular-nums figures.'),
  'motion-accordion': ui([...MOTION, 'lucide-react'], ['Map items to expandable buttons toggling open IDs with rotating chevron and AnimatePresence content fade.'], 'Keep focus rings clear.'),
  'animated-background': ui(MOTION, ['Render buttons inside a track sharing one layoutId highlight element that moves on hover and click.'], 'Reset hovered state on mouse leave.'),
  'animated-number': ui(MOTION, ['Feed the numeric prop into useSpring and format via useTransform to a tabular-nums motion.span.'], 'Set spring target inside useEffect.'),
  'motion-carousel': ui([...MOTION, 'lucide-react'], ['Translate a flex track with animate={{ x: `-${index * 100}%` }} using spring physics, paired with arrow and dot buttons.'], 'Disable arrows at boundaries.'),
  'custom-cursor': ui(MOTION, ['Track pointer coordinates relative to a bounded wrapper with useSpring motion values feeding a pointer-events-none badge.'], 'Hide badge on pointer leave.'),
  'motion-dialog': ui([...MOTION, 'lucide-react'], ['Portal or overlay a backdrop fading via AnimatePresence around a centered role="dialog" panel listening for Escape.'], 'Stop click propagation inside dialog.'),
  'motion-disclosure': ui([...MOTION, 'lucide-react'], ['Toggle aria-expanded state revealing secondary copy via AnimatePresence with subtle y offset and chevron rotation.'], 'Honor reduced motion.'),
  'in-view-reveal': ui(MOTION, ['Animate opacity, y, and blur using Framer Motion whileInView with viewport={{ once: true }}.'], 'Support replay key cleanly.'),
  'infinite-slider': ui(MOTION, ['Duplicate item list side-by-side and loop linear x translation from 0% to -50%, pausing on hover.'], 'Apply edge gradient mask.'),
  'magnetic-wrap': ui(MOTION, ['Measure pointer offset from element center and apply damped useSpring x/y transform on pointer move.'], 'Reset to 0 on leave.'),
  'morphing-popover': ui([...MOTION, 'lucide-react'], ['Swap a trigger button with an inline form inside AnimatePresence mode="wait" using spring scale settle.'], 'Disable submit when blank.'),
  'progressive-blur': ui([], ['Stack absolute layers with doubling backdrop-filter blur and offset linear-gradient masks.'], 'Mark overlay pointer-events-none and aria-hidden.'),
  'scroll-progress-bar': ui(MOTION, ['Bind Framer Motion useScroll({ container }) through useSpring to scaleX on an origin-left bar.'], 'Never animate width directly.'),
  'sliding-number': ui(MOTION, ['Split number into decimal columns, each translating a vertical 0-9 strip by -digit * 10%.'], 'Set fixed 1em height with overflow-hidden.'),
  'spotlight-lens': ui([], ['Position a soft radial-gradient circle using --component-accent at pointer coordinates inside an overflow-hidden card.'], 'Hide smoothly on leave.'),
  'text-effect': ui(MOTION, ['Split text into words and stagger opacity, y, and blur transitions cleanly per word.'], 'Wrap with flex-wrap for narrow viewports.'),
  'text-scramble': ui([], ['Run a short interval replacing unrevealed indices with random alphanumeric glyphs until progress completes.'], 'Clear interval on unmount and honor reduced motion.'),
  'text-shimmer-wave': ui(MOTION, ['Loop staggered color and subtle y offset keyframes across individual letters using --component-accent.'], 'Preserve spaces via non-breaking space.'),
  'tilt-panel': ui(MOTION, ['Map normalized pointer coordinates inside a perspective wrapper to sprung rotateX and rotateY transforms.'], 'Reset smoothly on leave.'),
  'expandable-toolbar': ui([...MOTION, 'lucide-react'], ['Pair a compact icon button bar with an AnimatePresence panel drawer above it toggling by active tab.'], 'Mark active button aria-pressed.'),
  'dot-pattern': ui([], ['Use an SVG <pattern> containing a centered circle and fill a 100% rect with currentColor.'], 'Apply mask-image for soft radial fade.'),
  'grid-pattern': ui([], ['Use an SVG <pattern> drawing top and left hairline path segments across a repeating tile.'], 'Keep strokes subtle via --border.'),
  'animated-grid-pattern': ui(MOTION, ['Render SVG grid lines plus selected motion.rect cells animating opacity on staggered loops.'], 'Honor reduced motion.'),
  'hexagon-pattern': ui([], ['Tile a repeating SVG hexagon path inside <defs><pattern>.'], 'Set aria-hidden and pointer-events-none.'),
  'striped-pattern': ui([], ['Render a CSS repeating-linear-gradient at -45deg with 1px --border hairlines.'], 'No SVG overhead needed.'),
  'interactive-grid-pattern': ui([], ['Lay out a CSS grid of cells lighting the hovered cell with color-mix --component-accent tint.'], 'Clear active cell on mouse leave.'),
  'light-rays': ui(MOTION, ['Position angled blurred gradient divs across a dark backdrop pulsing opacity slowly.'], 'Use neutral white and #4DA3FF only.'),
  'warp-background': ui(MOTION, ['Rotate a dual-axis linear-gradient grid in CSS perspective and translate Y on a linear loop.'], 'Clip cleanly with overflow-hidden.'),
  'noise-texture': ui([], ['Compose SVG feTurbulence with feColorMatrix saturate=0 inside a low-opacity full-bleed overlay.'], 'Keep pointer-events-none.'),
  'hyper-text': ui([], ['On hover or click, run an interval settling characters left-to-right from random uppercase glyphs.'], 'Clear interval on unmount.'),
  'sparkles-text': ui(MOTION, ['Place four-point SVG star icons absolutely around inline text pulsing scale, opacity, and rotation.'], 'Alternate --component-accent and --text-primary.'),
  'line-shadow-text': ui([], ['Layer an offset aria-hidden copy clipped to a repeating diagonal linear-gradient behind the text.'], 'Keep high foreground contrast.'),
  'highlighter-text': ui(MOTION, ['Animate an absolute origin-left span with scaleX from 0 to 1 behind text or as a bottom underline.'], 'Never animate width directly.'),
  'animated-shiny-text': ui(MOTION, ['Clip a 220% linear-gradient background to text and animate backgroundPosition smoothly across it.'], 'Honor reduced motion.'),
  'morphing-text': ui(MOTION, ['Swap words on an interval inside AnimatePresence mode="wait" crossfading opacity, blur, and subtle scale.'], 'Clear interval cleanly.'),
  'text-3d-flip': ui(MOTION, ['Stack front and back spans inside a perspective wrapper rotating around X with spring physics.'], 'Support keyboard focus and click.'),
  'dia-text-reveal': ui(MOTION, ['Animate polygon clipPath horizontally across the text on mount or replayKey change.'], 'Honor reduced motion.'),
  'scroll-velocity': ui(MOTION, ['Render two duplicated text tracks translating horizontally in opposite directions on linear loops.'], 'Clip with overflow-hidden.'),
  'android-mockup': ui([], ['Style a rounded dark bezel frame with subtle camera dot and clipped inner viewport container.'], 'Keep monochrome palette.'),
  'iphone-mockup': ui([], ['Style a rounded bezel with top Dynamic Island pill, inner viewport, and home indicator bar.'], 'Use neutral tokens.'),
  'safari-mockup': ui([], ['Build a bordered window header with three neutral dots and a centered monospace URL pill above content.'], 'Avoid colored traffic lights.'),
  'terminal-window': ui(MOTION, ['Render dark shell chrome and stagger monospace output lines upward with Framer Motion delays.'], 'Highlight success line in #4DA3FF.'),
  'code-comparison': ui([], ['Pair a view toggle (split/before/after) with responsive pre blocks showing monospace code snippets.'], 'Allow horizontal scroll on narrow panes.'),
  'animated-circular-progress': ui(MOTION, ['Draw two concentric SVG circles rotated -90deg and animate strokeDashoffset on the accent arc.'], 'Clamp input 0-100.'),
  'glare-hover': ui([], ['Slide a skewed white gradient overlay across a card with CSS transform translateX on hover.'], 'Keep overflow-hidden on card.'),
  'ripple-button': ui(MOTION, ['Record click offset coordinates and spawn an AnimatePresence scaling fade circle centered on that point.'], 'Clean up ripples after duration.'),
  'shiny-button': ui(MOTION, ['Loop a skewed translucent white highlight strip horizontally across an overflow-hidden accent button.'], 'Honor reduced motion.'),
  'lens-zoom': ui([], ['Render a circular pointer-following clipped overlay containing the children scaled by zoom and offset to match measured dimensions.'], 'Hide loupe on leave.'),
  'expandable-card': ui([...MOTION, 'lucide-react'], ['Toggle aria-expanded state revealing a details panel inside AnimatePresence with subtle y offset.'], 'Keep focus rings clear.'),
  'feature-carousel': ui(MOTION, ['Pair segmented progress buttons with AnimatePresence mode="wait" sliding step cards.'], 'Mark active step aria-pressed.'),
  'feature-voting': ui(['lucide-react'], ['Toggle voted flag, adjust count immutably, and sort list descending by vote count.'], 'Show active blue accent state.'),
  'family-drawer': ui([...MOTION, 'lucide-react'], ['Switch view state inside AnimatePresence mode="wait" with horizontal slide transitions and a Back control.'], 'Support keyboard navigation.'),
  'floating-panel': ui([...MOTION, 'lucide-react'], ['Swap trigger button with Save/Cancel confirmation card inside AnimatePresence mode="wait".'], 'Honor reduced motion.'),
  'shift-card': ui(MOTION, ['Slide title stack upward on hover/focus while fading in a bottom detail caption.'], 'Support keyboard focus-visible.'),
  'metal-button': ui([], ['Style a monochrome neutral vertical gradient button with crisp hairline border and subtle active scale.'], 'Maintain contrast in both themes.'),
  'pull-cord': ui(MOTION, ['Spring-animate a vertical cord knob downward on click while toggling ambient accent glow state.'], 'Expose aria-pressed.'),
  'now-playing': ui([...MOTION, 'lucide-react'], ['Combine three looping scaleY equalizer bars with Play/Pause and Skip track state buttons.'], 'Pause loops when paused or under reduced motion.'),
  'split-flap-text': ui(MOTION, ['Map characters to dark rounded tiles with horizontal seam line and staggered rotateX entrance.'], 'Provide aria-label for full word.'),
  'wheel-picker': ui(['lucide-react'], ['Render previous, active, and next options cyclically with modulo arithmetic and arrow buttons.'], 'Use tabular-nums.'),
  'notification-stack': ui(MOTION, ['Stack alert buttons with computed scale/opacity/y offsets when collapsed and flat list when expanded.'], 'Add Restore button when empty.'),
  'amount-pad': ui(['lucide-react'], ['Build a 3-column grid keypad updating a bounded string readout with backspace support.'], 'Span 0 across two columns.'),
  'status-island': ui(MOTION, ['Animate a dark rounded pill with Framer Motion layout prop switching dot, label, and detail copy.'], 'Honor reduced motion.'),
  'avatar-stack': ui([], ['Overlap circular monogram badges with negative horizontal space and gentle hover lift.'], 'Highlight primary badge in accent fill.'),
  'top-banner': ui(['lucide-react'], ['Conditionally render a dismissible flex bar with an option to restore it cleanly.'], 'Add aria-label on close button.'),
  'color-swatch-picker': ui(['lucide-react'], ['Map strict greyscale and #007AFF swatches to aria-pressed buttons updating active name and hex readout.'], 'Match checkmark contrast to swatch lightness.'),
  'filter-combobox': ui(['lucide-react'], ['Filter options array by case-insensitive input query and highlight selected row with check icon.'], 'Show friendly empty state.'),
  'member-card': ui([], ['Compose a dark monochrome card container with top blue dot, monospace spaced ID, and bottom metadata.'], 'Use tabular-nums.'),
  'gantt-strip': ui([], ['Position rounded schedule bars horizontally by percentage offsets across a neutral track.'], 'Distinguish active blocks in accent fill.'),
  'copy-snippet': ui(['lucide-react'], ['Copy command via navigator.clipboard and swap icon from Copy to Check temporarily.'], 'Handle clipboard rejection safely.'),
  'wave-reveal': ui(MOTION, ['Clip letters inside overflow-hidden and stagger y from 110% to 0%.'], 'Honor reduced motion.'),
  'counter-stat-card': ui(MOTION, ['Render KPI value in tabular-nums over origin-bottom scaleY animated bars.'], 'Highlight focal bar with --component-accent.'),
  'ai-context-meter': ui([], ['Scale a rounded fill bar via transform scaleX synced to an accessible range slider.'], 'Never animate width directly.'),
  'ai-reasoning-drawer': ui([...MOTION, 'lucide-react'], ['Toggle a concise reasoning note beneath a button header inside AnimatePresence.'], 'Keep copy readable and calm.'),
  'pulse-beacon': ui(MOTION, ['Emit staggered scale and opacity rings outward from a centered accent dot.'], 'Honor reduced motion.'),
  'step-progress-dots': ui(MOTION, ['Render dot buttons where the active step expands and pair with Back/Next buttons.'], 'Expose aria-current="step".'),
  'kbd-shortcut-bar': ui([], ['Lay out shortcut labels paired with bordered monospace kbd keycaps.'], 'Use neutral tokens.'),
  'toast-queue': ui([...MOTION, 'lucide-react'], ['Maintain a bounded queue array animated inside AnimatePresence with dismiss controls.'], 'Cap visible toasts cleanly.'),
  'docs-code-tabs': ui(['lucide-react'], ['Switch displayed shell command by manager tab with clipboard copy icon confirmation.'], 'Use monospace font.'),
  'docs-api-endpoint': ui(['lucide-react'], ['Combine HTTP method badge and monospace path button expanding a formatted JSON preview.'], 'Keep contrast clear.'),
  'spotlight-faq': ui([], ['Render FAQ button rows where the open item receives a 3px left --component-accent border.'], 'Expose aria-expanded.'),
  'waitlist-bar': ui(['lucide-react'], ['Swap a rounded email form into a confirmation pill with Reset button on submit.'], 'Mark email input required.'),
  'kibo-announcement': ui(['lucide-react'], ['Wrap tag pill, label, and arrow icon in a rounded-full bordered surface pill.'], 'Use accent fill for tag only.'),
  'kibo-comparison': ui([], ['Overlay Light panel clipped by inset(0 calc(100% - pos%) 0 0) above Dark panel synced to range slider.'], 'Keep accent divider line crisp.'),
  'kibo-cursor': ui([...MOTION, 'lucide-react'], ['Animate MousePointer2 icon + rounded name tag pill along keyframe x/y coordinates.'], 'Honor reduced motion.'),
  'kibo-deck': ui(MOTION, ['Rotate items array on top-card click while applying offset y, scale, and opacity by index.'], 'Disable non-front buttons.'),
  'kibo-dialog-stack': ui(['lucide-react'], ['Track step index across card pages with Back and Next footer actions.'], 'Disable Back on first step.'),
  'kibo-glimpse': ui(MOTION, ['Toggle a floating card popover beneath an inline link button on hover/focus/click.'], 'Use AnimatePresence.'),
  'kibo-pill': ui(['lucide-react'], ['Style bordered rounded-full pills highlighting active state with Check icon and accent border.'], 'Avoid decorative status dots.'),
  'kibo-rating': ui(['lucide-react'], ['Maintain hover preview and committed rating index across five Star buttons.'], 'Add aria-label per star.'),
  'kibo-relative-time': ui(['lucide-react'], ['Toggle exact UTC readout on button click alongside quick sample unit pills.'], 'Use monospace tabular text.'),
  'kibo-sandbox': ui([], ['Switch between Preview button output and Edit text input driving the same state string.'], 'Keep accessible input label.'),
  'kibo-spinner': ui(['lucide-react'], ['Combine LoaderCircle and border-top CSS spin ring in neutral and accent hues.'], 'Add role="status".'),
  'kibo-status': ui(['lucide-react'], ['Pair crisp Lucide icons with text labels inside bordered rounded-xl badges.'], 'Avoid red/green/amber.'),
  'kibo-stories': ui([], ['Display segmented top progress bars above a dark clickable card cycling story indices.'], 'High contrast dark surface.'),
  'kibo-theme-switcher': ui(['lucide-react'], ['Group Light/Dark/System icon buttons inside a sunken rounded-full pill track.'], 'Expose aria-pressed.'),
  'kibo-ticker': ui(MOTION, ['Duplicate monospace items side-by-side and loop linear x translation from 0% to -50%.'], 'Mask horizontal edges.'),
  'kibo-marquee': ui(MOTION, ['Duplicate pill badges side-by-side and translate smoothly with edge gradient masking.'], 'Honor reduced motion.'),
  'kokonut-action-search': ui(['lucide-react'], ['Filter action array by search input and display shortcut kbd badges per row.'], 'Show selected confirmation.'),
  'kokonut-ai-diff-review': ui(['lucide-react'], ['Display monospace removed/added rows above Accept and Reject state buttons.'], 'Show current status label.'),
  'kokonut-ai-plan': ui(['lucide-react'], ['Render toggleable checklist rows computing done/total ratio cleanly.'], 'Strike through completed labels.'),
  'kokonut-ai-tool-calls': ui(['lucide-react'], ['Wrap tool call name, status badge, and expandable JSON pre block inside a button toggle.'], 'Expose aria-expanded.'),
  'kokonut-ai-suggestions': ui(['lucide-react'], ['Render selectable prompt chips updating active queued prompt caption.'], 'Mark active chip aria-pressed.'),
  'kokonut-ai-model-selector': ui(['lucide-react'], ['Style radio button rows with subtle accent tint and Check icon on selection.'], 'Use aria-pressed.'),
  'kokonut-ai-memory': ui(['lucide-react'], ['Render removable memory pills with X buttons and Restore all fallback.'], 'Preserve immutable filtering.'),
  'kokonut-ai-test-results': ui(['lucide-react'], ['Divide verification rows pairing CheckCircle2 accent icons with monospace details.'], 'Keep clean contrast.'),
  'kokonut-ai-checkpoint': ui(['lucide-react'], ['Track active checkpoint ID across rows showing Active or Restore controls.'], 'Highlight active bookmark icon.'),
  'kokonut-save-status': ui(['lucide-react'], ['Cycle saved/saving/offline state swapping LoaderCircle, Check, and Cloud icons.'], 'Keep button focus-visible.'),
  'kokonut-tip-selector': ui([], ['Lay out discrete numeric buttons in a 4-column grid updating live serving summary.'], 'Use tabular-nums.'),
  'kokonut-profile-menu': ui(['lucide-react'], ['Toggle monochrome menu list under an avatar member header button.'], 'Rotate chevron on open.'),
  'kokonut-glitch-text': ui(MOTION, ['Layer an aria-hidden accent copy animating tiny horizontal x shifts on a loop.'], 'Honor reduced motion.'),
  'kokonut-slot-picker': ui([], ['Display time buttons in a 3-column grid highlighting the chosen slot with accent fill.'], 'Use monospace tabular-nums.'),
  'kokonut-focal-point': ui([], ['Capture click offset relative to a rule-of-thirds button and position crosshair marker by %.'], 'Clamp coordinates 0-100.'),
  'kokonut-photo-straighten': ui([], ['Bind a -25..25 range input directly to CSS rotate transform on a framed card.'], 'Show tabular degree readout.'),
  'cult-direction-tabs': ui(MOTION, ['Store [index, direction] tuple and pass direction sign into AnimatePresence slide x offsets.'], 'Honor reduced motion.'),
  'cult-cosmic-button': ui([], ['Style a dark rounded-full button with a top 1px centered blue gradient specular highlight.'], 'Use active:scale-95.'),
  'cult-border-beam-card': ui(MOTION, ['Spin a conic-gradient element behind an inner rounded card inside an overflow-hidden wrapper.'], 'Use #007AFF accent stop.'),
  'cult-border-beam-input': ui(MOTION, ['Show the rotating conic-gradient rim only when input has focus.'], 'Honor reduced motion.'),
  'cult-cutout-card': ui([], ['Overlay circular side cutouts matching the surrounding surface behind a dashed divider line.'], 'Keep high contrast.'),
  'cult-collab-avatar': ui([], ['Overlap circular monogram avatars beside a concise editing count label.'], 'Use accent fill for primary avatar.'),
  'cult-feature-poll': ui([], ['Render option buttons backed by origin-left scaleX percentage bars recomputed on vote click.'], 'Expose aria-pressed.'),
  'cult-minimal-card': ui([], ['Nest a rounded-2xl media well inside a rounded-3xl bordered surface with uniform padding.'], 'Keep borders subtle.'),
  'cult-texture-button': ui([], ['Wrap a blue fill button with inset top highlight inside a sunken outer bevel frame.'], 'Translate down 1px on active.'),
  'cult-neumorph-button': ui([], ['Switch between outer soft shadow and inset shadow on aria-pressed toggle.'], 'Use transition-colors, not transition-all.'),
  'cult-popover-form': ui(['lucide-react'], ['Toggle between trigger pill, textarea submit form, and sent confirmation pill.'], 'Disable empty submit.'),
  'cult-terminal-anim': ui([], ['Step visible script line count on an interval inside a dark monospace card.'], 'Clear interval cleanly.'),
  'cult-typewriter': ui([], ['Slice active phrase up to an incrementing character index with a trailing accent caret.'], 'Honor reduced motion.'),
  'cult-circuit-board': ui([], ['Draw orthogonal and 45-degree SVG paths with terminal node circles behind a label badge.'], 'Use --component-accent subtly.'),
  'cult-distorted-glass': ui([], ['Apply an SVG feTurbulence + feDisplacementMap filter to a backdrop-blur overlay slab.'], 'Scope filter id via useId.'),
  'cult-edge-blur': ui([], ['Layer pointer-events-none top and bottom linear-gradient overlays fading into --surface.'], 'Never block scroll.'),
  'cult-logo-carousel': ui(MOTION, ['Duplicate uppercase wordmarks side-by-side and loop linear x translation with masked edges.'], 'Honor reduced motion.'),
  'fuma-banner': ui(['lucide-react'], ['Conditionally render a full-width accent banner with dismiss button and restore fallback.'], 'Keep high contrast white ink.'),
  'fuma-cards': ui(['lucide-react'], ['Lay out bordered icon+title navigation cards highlighting border on hover.'], 'Use responsive grid.'),
  'fuma-github-info': ui(['lucide-react'], ['Compose Github icon, monospace repo label, and neutral license pill.'], 'Inline flex layout.'),
  'fuma-inline-toc': ui(['lucide-react'], ['Toggle heading buttons inside a bordered card marking the active item with left accent rule.'], 'Expose aria-expanded.'),
  'fuma-tabs': ui([], ['Use bottom border-2 indicator under active tab switching description panel below.'], 'Expose aria-pressed.'),
  'fuma-heading-anchor': ui(['lucide-react'], ['Swap Link2 icon to Check briefly when heading button is clicked.'], 'Clear timer cleanly.'),
  'coss-alert': ui(['lucide-react'], ['Pair Info icon in accent hue with concise heading and body inside bordered surface.'], 'Add role="status".'),
  'coss-breadcrumb': ui(['lucide-react'], ['Map trail strings separated by ChevronRight icons emphasizing the final node.'], 'Wrap in nav aria-label="Breadcrumb".'),
  'coss-empty-state': ui(['lucide-react'], ['Center icon well, title, description, and primary action inside a dashed border card.'], 'Keep calm spacing.'),
  'coss-meter': ui([], ['Scale rounded fill bar with transform scaleX inside role="meter" container.'], 'Never animate width directly.'),
  'coss-number-field': ui(['lucide-react'], ['Bind minus/plus buttons to bounded numeric state shown in tabular monospace.'], 'Disable buttons at min/max.'),
  'coss-otp-field': ui([], ['Render 4 single-char numeric inputs advancing ref focus when a digit is entered.'], 'Strip non-digits cleanly.'),
  'animata-ai-button': ui(['lucide-react'], ['Rotate Sparkles icon subtly and lift button slightly on hover.'], 'Use active:scale-95.'),
  'animata-duolingo-button': ui([], ['Style a thick border-b-4 accent button flattening border and translating down on active.'], 'Use pure blue shade #0051B3.'),
  'animata-flip-words': ui(MOTION, ['Swap inline word spans vertically inside AnimatePresence mode="wait" on an interval.'], 'Honor reduced motion.'),
  'animata-progress-ring': ui([], ['Rotate SVG circle -90deg and update strokeDashoffset smoothly on click.'], 'Add aria-label with %.'),
  'animata-swipe-button': ui(['lucide-react'], ['Slide an origin-left scaleX accent fill behind text and arrow icon on group hover.'], 'Never animate width directly.'),
  'animata-ticker-text': ui(MOTION, ['Duplicate bold monospace strings side-by-side translating x linearly inside border-y rules.'], 'Honor reduced motion.'),
  'smooth-power-slider': ui([], ['Overlay transparent range input atop a rounded bar scaled with transform scaleX.'], 'Show tabular readout.'),
  'smooth-clip-reveal': ui(MOTION, ['Animate CSS clipPath circle radius cleanly between collapsed and expanded states.'], 'Honor reduced motion.'),
  'smooth-tag-group': ui([], ['Toggle tags in an array state rendering filled accent pills for active items.'], 'Expose aria-pressed.'),
  'smooth-review-card': ui(['lucide-react'], ['Pair 5 accent Star icons with concise cat-themed review copy.'], 'Keep playful non-fabricated copy.'),
  'smooth-copy-pill': ui(['lucide-react'], ['Copy token string on click and flip icon briefly to Check.'], 'Handle clipboard rejection safely.'),
  'smooth-status-switch': ui(MOTION, ['Spring-translate thumb inside role="switch" pill updating accompanying status text.'], 'Expose aria-checked.'),
  'fuma-accordion': ui(['lucide-react'], ['Map FAQ items into bordered expandable buttons with rotating chevron icon.'], 'Expose aria-expanded.'),
  'fuma-code-block': ui(['lucide-react'], ['Pair monospace header filename and copy icon button over a scrollable pre snippet.'], 'Clear copy timeout cleanly.'),
  'fuma-files': ui(['lucide-react'], ['Indent child file entries inside a left hairline rail under a toggleable folder button.'], 'Rotate chevron smoothly.'),
  'fuma-image-zoom': ui(['lucide-react'], ['Scale centered figure content smoothly between 1x and 1.25x inside overflow-hidden frame.'], 'Toggle zoom icon.'),
  'fuma-search-dialog': ui(['lucide-react'], ['Filter docs list case-insensitively inside a bordered card panel.'], 'Keep clean focus outline.'),
  'fuma-sidebar-nav': ui([], ['Highlight active navigation button with subtle --component-accent tint and semibold ink.'], 'Wrap in nav aria-label.'),
  'fuma-badge-row': ui([], ['Render monospace rounded-md pills accenting only the primary version pill.'], 'Use wrap flex layout.'),
  'fuma-page-pager': ui(['lucide-react'], ['Arrange Previous and Next bordered cards in a balanced 2-column grid.'], 'Accent Next label.'),
  'fuma-note-card': ui(['lucide-react'], ['Style sunken rounded-xl callout with Info accent icon and concise copy.'], 'Keep contrast legible.'),
  'shader-silk-wave': ui(MOTION, ['Animate blurred layered radial gradients in #4DA3FF, #0071EB, and white over neutral-950.'], 'Honor reduced motion.'),
  'shader-prism-orb': ui(MOTION, ['Rotate a circular conic-gradient ring behind a blurred obsidian center cap.'], 'Use blue ramp and pure neutrals only.'),
  'atomic-sticker-peel': ui(MOTION, ['Layer a solid rounded badge over a dashed placeholder rotating via spring on hover/click.'], 'Use aria-label.'),
  'atomic-rotating-word': ui(MOTION, ['Swap inline word spans vertically inside AnimatePresence mode="wait".'], 'Honor reduced motion.'),
  'atomic-about-panel': ui(['lucide-react'], ['Toggle concise colophon note below a chevron header button.'], 'Expose aria-expanded.'),
  'atomic-stage-card': ui([], ['Place centered specimen well above a hairline-divided title and version footer.'], 'Use neutral tokens.'),
  'twenty-first-bookmark': ui(['lucide-react'], ['Toggle filled Bookmark icon and tabular saved counter on click.'], 'Expose aria-pressed.'),
  'twenty-first-kpi-grid': ui([], ['Render 3-column divide-x stats grid displaying real catalog figures in tabular-nums.'], 'Never invent metrics.'),
  'twenty-first-feature-row': ui(['lucide-react'], ['Arrange three concise feature cards highlighting accent icons above short copy.'], 'Balanced grid gaps.'),
  'twenty-first-cmd-pill': ui(['lucide-react'], ['Pair search icon and placeholder label with monospace kbd keycap pill.'], 'Focus ring visible.'),
  'twenty-first-avatar-chip': ui([], ['Wrap monogram circle and two-line author caption inside a rounded-full pill.'], 'Use accent fill.'),
  'kibo-calendar': ui(['lucide-react'], ['Render 7-column day grid with month stepper arrows and blue active day button.'], 'Use tabular-nums.'),
  'kibo-editor': ui(['lucide-react'], ['Pair formatting toggle buttons with controlled textarea reflecting active font classes.'], 'Expose aria-pressed.'),
  'kibo-image-crop': ui([], ['Switch dashed crop frame dimensions between 1:1, 4:3, and 16:9 presets.'], 'Highlight active ratio pill.'),
  'kibo-image-zoom': ui(['lucide-react'], ['Scale centered specimen card smoothly between 1x and 1.45x inside overflow-hidden frame.'], 'Toggle icon cleanly.'),
  'kibo-list': ui(['lucide-react'], ['Swap adjacent array elements immutably via Up/Down row buttons.'], 'Disable bounds buttons.'),
  'kibo-reel': ui(['lucide-react'], ['Style a vertical dark card pairing Play/Pause and Next clip buttons.'], 'Keep high contrast.'),
  'kibo-table': ui(['lucide-react'], ['Sort table rows numerically on clickable header toggle using tabular monospace figures.'], 'Keep hairline dividers.'),
  'kibo-video-player': ui(['lucide-react'], ['Combine Play/Pause button, timeline range scrubber, and Mute toggle inside a dark card.'], 'Pad seconds with leading zero.'),
  'magic-animated-gradient-text': ui(MOTION, ['Clip animated backgroundPosition linear-gradient across neutral and #007AFF stops.'], 'Honor reduced motion.'),
  'magic-animated-theme-toggler': ui([...MOTION, 'lucide-react'], ['Spin Sun/Moon icon inside a circular button toggling light/dark preview state.'], 'Expose aria-pressed.'),
  'magic-aurora-text': ui(MOTION, ['Animate a 240% linear-gradient background clipped to oversized display text.'], 'Honor reduced motion.'),
  'magic-backlight': ui([], ['Layer a blurred accent radial div directly behind a crisp bordered surface card.'], 'Mark halo aria-hidden.'),
  'magic-blur-fade': ui(MOTION, ['Transition opacity, y, and blur filter cleanly on mount or replay key change.'], 'Honor reduced motion.'),
  'magic-tweet-card': ui(['lucide-react'], ['Render avatar monogram, author handle, body copy, and neutral icon counts.'], 'Keep cat demo copy.'),
  'magic-comic-text': ui([], ['Style slightly rotated display word with crisp dark WebkitTextStroke and blue offset textShadow.'], 'Use neutral + #007AFF only.'),
  'magic-confetti': ui(MOTION, ['Burst evenly spaced radial dot spans outward on button click via keyed Framer Motion.'], 'Honor reduced motion.'),
  'magic-dotted-map': ui([], ['Plot deterministic SVG circle grid emphasizing focal nodes with --component-accent.'], 'Provide aria-label.'),
  'magic-particles': ui(MOTION, ['Float soft circles vertically inside an overflow-hidden card with staggered delays.'], 'Honor reduced motion.'),
  'magic-dither': ui([], ['Paint repeating radial-gradient 8px dot grid beneath a readable centered label badge.'], 'Keep foreground high contrast.'),
  'magic-glyph-matrix': ui([], ['Advance hex glyphs across an 8x4 grid highlighting periodic indices in #4DA3FF.'], 'Clear interval cleanly.'),
  'magic-hero-video-dialog': ui(['lucide-react'], ['Swap preview play button card into a dark playback panel with X close control.'], 'Add aria-label.'),
  'magic-icon-cloud': ui([...MOTION, 'lucide-react'], ['Rotate parent ring clockwise while counter-rotating positioned icon badges smoothly.'], 'Honor reduced motion.'),
  'magic-interactive-hover-button': ui(['lucide-react'], ['Shift label left and reveal ArrowRight while filling accent color on hover.'], 'Focus ring visible.'),
  'magic-kinetic-text': ui(MOTION, ['Animate letterSpacing outward via Framer Motion whileHover spring.'], 'Honor reduced motion.'),
  'magic-spotlight-card': ui([], ['Track pointer offsets to position a soft radial blue spotlight beneath card text.'], 'Hide on leave.'),
  'magic-neon-card': ui([], ['Wrap inner surface inside a 2px blue-to-neutral gradient rim with soft blue box-shadow.'], 'Pure blue hue only.'),
  'magic-pixel-image': ui([], ['Overlay a 7x4 grid of opacity-varied cells fading out on click toggle.'], 'Expose aria-label.'),
  'magic-rainbow-button': ui(MOTION, ['Animate blue-and-white gradient backgroundPosition behind an inner dark rounded button.'], 'Monochrome compliant.'),
  'magic-shine-border': ui(MOTION, ['Animate border gradient sweep behind a rounded surface card.'], 'Honor reduced motion.'),
  'magic-text-reveal': ui([], ['Compare each word index threshold against a controlled range slider toggling opacity.'], 'High readable contrast.'),
  'magic-smooth-cursor': ui(MOTION, ['Feed pointer coordinates into useSpring x/y driving a circular accent ring inside a bounded box.'], 'Hide on leave.'),
  'magic-video-text': ui(MOTION, ['Clip animated repeating-radial-gradient background to oversized display typography.'], 'Honor reduced motion.'),
  'coss-autocomplete': ui([], ['Filter suggestions array on input focus/change and populate value on button click.'], 'Close menu cleanly on blur.'),
  'coss-checkbox-group': ui(['lucide-react'], ['Render role="checkbox" rows inside a bordered fieldset toggling blue check boxes.'], 'Expose aria-checked.'),
  'coss-collapsible': ui(['lucide-react'], ['Toggle bordered release note body below a chevron button header.'], 'Expose aria-expanded.'),
  'coss-composer': ui(['lucide-react'], ['Combine controlled input with disabled-when-empty blue send button.'], 'Show submitted feedback.'),
  'coss-context-menu': ui([], ['Open a floating menu on both click and onContextMenu preventing browser menu.'], 'Track last selected action.'),
  'coss-frame': ui([], ['Nest a rounded-xl bordered surface inside a rounded-2xl sunken container with footer rail.'], 'Use neutral tokens.'),
  'coss-input-group': ui([], ['Join prefix span, flexible input, and suffix span inside a single focus-within bordered row.'], 'Add aria-label.'),
  'coss-toggle-group': ui([], ['Group buttons inside an overflow-hidden rounded-xl border highlighting active item in accent fill.'], 'Expose aria-pressed.'),
  'coss-alert-dialog': ui([], ['Render role="alertdialog" confirmation card toggling open state on Cancel/Archive.'], 'Show reopen button.'),
  'coss-fieldset': ui([], ['Wrap label, input, and hint text inside semantic fieldset + legend.'], 'Connect htmlFor and id.'),
  'coss-form': ui([], ['Validate input length on submit and render crisp inline feedback copy.'], 'Clear message on edit.'),
  'coss-menu': ui(['lucide-react'], ['Toggle dropdown menu panel beneath an Actions trigger tracking last selection.'], 'Expose aria-expanded.'),
  'coss-preview-card': ui([], ['Display bordered summary card beneath an inline handle button on hover/click.'], 'Use neutral tokens.'),
  'coss-radio-group': ui([], ['Render role="radio" rows inside role="radiogroup" with nested blue selected dot.'], 'Expose aria-checked.'),
  'coss-scroll-area': ui([], ['Pair sticky header bar over max-height overflow-y-auto divided rows.'], 'Clean neutral scrollbar.'),
  'coss-sheet': ui(['lucide-react'], ['Position a bordered right-edge drawer inside a relative overflow-hidden container.'], 'Provide close button.'),
  'coss-sidebar': ui(['lucide-react'], ['Highlight active rail button with subtle accent tint and semibold ink.'], 'Keep focus rings clear.'),
  'coss-toolbar': ui(['lucide-react'], ['Wrap icon toggle buttons inside role="toolbar" with aria-pressed states.'], 'Use aria-label per icon.'),
  'twenty-first-aurora-bg': ui(MOTION, ['Translate a wide blurred blue-and-white linear gradient across a dark container.'], 'Honor reduced motion.'),
  'twenty-first-circle-progress': ui([], ['Rotate SVG circle -90deg and update strokeDashoffset on click.'], 'Use tabular-nums.'),
  'twenty-first-copy-prompt': ui(['lucide-react'], ['Copy prompt string via navigator.clipboard with temporary Check confirmation.'], 'Clear timeout cleanly.'),
  'twenty-first-error-page': ui([], ['Center monospace 404 code, concise title, cat subtitle, and return button.'], 'Keep high contrast.'),
  'twenty-first-fullscreen-btn': ui(['lucide-react'], ['Toggle aria-pressed swapping Maximize2 and Minimize2 icons.'], 'Keep focus rings clear.'),
  'twenty-first-github-stars': ui(['lucide-react'], ['Split bordered button between Star icon toggle and monospace badge cell.'], 'Use accent fill on Star.'),
  'twenty-first-hero-pill': ui(['lucide-react'], ['Wrap accent version pill, announcement copy, and arrow icon in rounded-full bar.'], 'Use neutral borders.'),
  'twenty-first-multiselect': ui(['lucide-react'], ['Display removable blue chips in well above + add buttons for remaining options.'], 'Keep immutable state.'),
  'twenty-first-newsletter': ui(['lucide-react'], ['Swap inline email form into confirmation row with Check icon on submit.'], 'Mark email required.'),
  'twenty-first-resizable': ui([], ['Drive flexBasis percentage of left pane from range input beside a 2px accent divider.'], 'Clamp 25..75%.'),
  'kokonut-account-card': ui(['lucide-react'], ['Pair monogram avatar, role label, and toggleable active/paused footer button.'], 'Keep high contrast.'),
  'kokonut-apple-activity': ui([], ['Render three concentric SVG circles rotated -90deg with strokeDashoffset percentages.'], 'Use neutral and blue ramp.'),
  'kokonut-attract-button': ui([...MOTION, 'lucide-react'], ['Pull orbiting dot spans smoothly toward button center on hover via Framer Motion spring.'], 'Honor reduced motion.'),
  'kokonut-boarding-pass': ui([], ['Arrange origin, code, and destination above a dashed divider and passenger footer.'], 'Use cat copy.'),
  'kokonut-break-glass': ui(['lucide-react'], ['Require two clicks (armed -> triggered) inside a bordered safety frame with Reset option.'], 'Distinct armed state.'),
  'cult-apple-keyboard': ui([], ['Style rounded keycaps with bottom 3px neutral bevel lighting active key in accent fill.'], 'Use monospace font.'),
  'cult-apple-watch': ui([], ['Frame a dark rounded-36px watch bezel around tabular monospace clock typography.'], 'High contrast readout.'),
  'cult-folded-card': ui([], ['Position a subtle top-right folded triangle corner that shifts on click disclosure.'], 'Readable contrast.'),
  'cult-halo-notification': ui(['lucide-react'], ['Style bordered notification card with soft blue shadow halo and dismiss/restore toggle.'], 'Provide aria-label.'),
  'cult-grid-beam': ui(MOTION, ['Translate a thin horizontal blue gradient streak continuously across a 36px CSS grid.'], 'Honor reduced motion.'),
  'animata-blurry-blob': ui(MOTION, ['Drift a blurred radial blue circle smoothly behind centered foreground typography.'], 'Honor reduced motion.'),
  'animata-follow-button': ui(['lucide-react'], ['Swap Plus/Check icons and fill color on aria-pressed toggle.'], 'Use active:scale-95.'),
  'animata-slide-arrow': ui(['lucide-react'], ['Nest a circular accent arrow badge inside a rounded-full pill shifting right on hover.'], 'Focus ring visible.'),
  'animata-blur-stack': ui([], ['Dim non-focused rows via opacity while highlighting the focused row with accent border.'], 'Support click and hover.'),
  'animata-swap-text-card': ui([], ['Toggle headline and kicker copy cleanly on hover and click.'], 'Keep stable card width.'),
  'interactive-orb-canvas': ui([], ['Project 210 3D nodes on HTML5 Canvas using Fibonacci sphere, torus, and helix target arrays with drag inertia, pointer repulsion, and depth-sorted accent filaments.'], 'Scale canvas by devicePixelRatio and honor reduced motion.'),
  'elastic-audio-deck': ui([...MOTION, 'lucide-react'], ['Build a 32-bar interactive scrubbable waveform with per-bar seeking, interval playback timer, speed cycler, volume range, and track switching.'], 'Clear interval cleanly on unmount or pause.'),
  'magnetic-command-palette': ui([...MOTION, 'lucide-react'], ['Combine fuzzy input filtering, keyboard arrow/Enter/Esc navigation, shared layoutId selection highlight, and nested sub-page drill-in state.'], 'Clamp active index safely after filtering.'),
  'spring-kanban-workspace': ui([...MOTION, 'lucide-react'], ['Pair an animated SVG completion ring with inline task creation, priority filter, Framer Motion layout reflow across 3 columns, and single-step Undo deletion.'], 'Use immutable state updates.'),
  'interactive-chart-studio': ui(MOTION, ['Compute smooth cubic-bezier SVG paths from range datasets, animate Area/Bar morphs, and overlay invisible hit-test columns driving live crosshair readouts.'], 'Clamp min/max padding cleanly.'),
  'liquid-glass-dock-pro': ui([...MOTION, 'lucide-react'], ['Map continuous mouseX distance per icon via useTransform + useSpring into scale and vertical lift with floating tooltips and badge pills.'], 'Reset mouseX to Infinity on leave.'),
  'morphing-filter-drawer': ui([...MOTION, 'lucide-react'], ['Combine shared layoutId category tabs, numeric range slider, and sort toggle over AnimatePresence popLayout cards.'], 'Show Reset button when filtered.'),
  'interactive-credit-card-3d': ui([...MOTION, 'lucide-react'], ['Nest a spring-tilted perspective wrapper around a rotateY(180deg) preserve-3d flip card with radial glare sheen, copyable PIN, and finish selector.'], 'Set backfaceVisibility hidden on both faces.'),
  'shader-mesh-playground': ui([...MOTION, 'lucide-react'], ['Render a low-res ImageData interference field onto an HTML5 Canvas driven by speed, turbulence, and contrast refs, mixing neutral ink with the single blue accent.'], 'Pause cleanly on prefers-reduced-motion and cancelAnimationFrame on unmount.'),
  'physics-drag-deck': ui([...MOTION, 'lucide-react'], ['Pair Framer Motion drag="x" with useMotionValue/useTransform rotation and Keep/Skip stamp opacities over depth-scaled background cards and Undo history state.'], 'Set touchAction none on draggable card.'),
  'reactive-data-table': ui(['lucide-react'], ['Combine memoized search filtering, multi-column sorting, Set-based row selection with contextual bulk archive bar, density padding toggle, and clamped pagination.'], 'Clamp page index after filtering or archiving.'),
  'ai-streaming-chat-lab': ui([...MOTION, 'lucide-react'], ['Stream answer tokens via interval slicing with Stop/Regenerate cleanup, model toggle, tool-call chip, AnimatePresence reasoning trace, and custom prompt form.'], 'Clear streaming interval on unmount.'),
  'morphing-pricing-matrix': ui([...MOTION, 'lucide-react'], ['Animate Monthly/Yearly toggle with shared layoutId, drive live tabular plan totals from a seat-count range slider, and toggle an accessible feature comparison table.'], 'Honor reduced motion.'),
  'interactive-timeline-gantt': ui([...MOTION, 'lucide-react'], ['Position horizontal schedule bars using percentage width and GPU-composited translateX shifts, paired with clickable day headers moving a vertical cursor line.'], 'Clamp start index between 0 and maxCols - span.'),
  'interactive-token-workbench': ui(['lucide-react'], ['Bind range sliders, heading weight toggles, and preview polarity state directly to inline CSS values on a live specimen card and generate copyable :root tokens.'], 'Keep pure greyscale plus blue ramp.'),
  'layered-notification-center': ui([...MOTION, 'lucide-react'], ['Layer shared layoutId filter tabs over AnimatePresence popLayout rows supporting per-item read toggling, mark-all-read, and single-step Undo archive restore.'], 'Update state immutably.'),
  'kokonut-clip-trimmer': ui([...MOTION, 'lucide-react'], ['Track start, end, and playhead seconds over waveform bars with pointer-captured In/Out handles, optional 2s snapping, and playback interval loop.'], 'Use touchAction none on track.'),
  'kokonut-flow-field': ui([...MOTION, 'lucide-react'], ['Advance 190 particles along a sine/cosine angle field on dark Canvas 2D with fading alpha fill, pointer swirl blending, and turbulence slider.'], 'Honor reduced motion and cancel RAF.'),
  'kokonut-ai-terminal': ui(['lucide-react'], ['Evaluate built-in command map with Up/Down history index, quick pill buttons, aria-live output log, and clear command.'], 'Keep high contrast on dark surface.'),
  'cult-family-button': ui([...MOTION, 'lucide-react'], ['Swap a rounded trigger pill and compact multi-action tray inside AnimatePresence mode="wait" with spring scale/y transitions and timed Done state.'], 'Focus rings on all buttons.'),
  'cult-direction-aware-tabs': ui([...MOTION], ['Store [index, direction] state tuple and pass custom direction into AnimatePresence to slide panels left or right matching tab order.'], 'Clamp reduced motion.'),
  'animata-boids-ecosystem': ui([...MOTION], ['Simulate separation, alignment, and cohesion across 48 agents on Canvas 2D with edge wrapping, pointer attract/repel force, and cruise speed clamp.'], 'Honor reduced motion.'),
  'smooth-candlestick-chart': ui([], ['Render SVG wicks and bodies scaled from min/max bounds with hover hit-test rects driving live OHLC readouts in tabular numerals.'], 'Keep pure grey and blue only.'),
  'smooth-ambient-fader': ui(['lucide-react'], ['Pair four channel range sliders with origin-bottom scaleY meter bars, mute flags, computed master average, and preset objects.'], 'Expose aria-label on sliders and mutes.'),
  'kokonut-ai-file-tree': ui(['lucide-react'], ['Recursively render directory/file tree nodes with open-dir Set state, live query pruning, and selected file metadata bar.'], 'Preserve keyboard focus outlines.'),
  'kokonut-focal-point-picker': ui(['lucide-react'], ['Capture pointer coordinates inside a grid pad, clamp X/Y percentages, support arrow-key nudging, and translate a scaled crop preview.'], 'Set touchAction none on pad.'),
  'cult-hero-heatmap': ui([], ['Render 84 grid buttons mapped to five neutral-to-blue opacity steps with hover/focus day inspection and metric switching.'], 'Use tabular numerals.'),
  'animata-led-board': ui([], ['Project 5-row character bitmaps onto a 17x7 clickable LED button grid with Set-based toggle overrides and active pixel counter.'], 'Keep high contrast on dark frame.'),
  'smooth-box-plot-chart': ui([], ['Compute vertical SVG whisker, box, and median coordinates from min/Q1/median/Q3/max tuples with interactive zone highlighting.'], 'Keep pure grey and blue only.'),
  'twenty-first-bookmark-button': ui([...MOTION, 'lucide-react'], ['Toggle aria-pressed state with spring whileTap press and icon pop scaling plus live tabular count badge.'], 'Honor reduced motion.'),
  'kokonut-ai-voice': ui([...MOTION, 'lucide-react'], ['Drive 22 origin-center scaleY bars from an interval tick counter alongside recording/done/idle states and transcript card.'], 'Clear interval on stop/unmount.'),
  'kokonut-ai-agent-lanes': ui(['lucide-react'], ['Step lane progress numbers inside an interval updating origin-left scaleX bars and Check completion pills.'], 'Pause automatically when all reach 100%.'),
  'kokonut-ai-branches': ui(['lucide-react'], ['Store branch replies in an array with active index navigation and inline form appending new siblings.'], 'Clamp prev/next buttons.'),
  'kokonut-caustics-background': ui([...MOTION], ['Evaluate summed sine/cosine ridge interference per pixel in Canvas ImageData mixing dark neutral base with blue crests.'], 'Honor reduced motion.'),
  'kokonut-avatar-picker': ui([], ['Combine preset monogram tiles, shape class switcher, and optional ring styling over a central live avatar preview.'], 'Keep pure neutral and blue ramp.'),
  'cult-collab-toolbar': ui([...MOTION, 'lucide-react'], ['Share layoutId across rounded tool buttons inside a pill container beside overlapping monogram avatars.'], 'Focus rings on every icon button.'),
  'cult-expandable-screen': ui([...MOTION, 'lucide-react'], ['Swap compact button card and expanded panel inside AnimatePresence mode="popLayout" with snappy exit transition.'], 'Honor reduced motion.'),
  'cult-halo-dropzone': ui(['lucide-react'], ['Track dragOver styling and queued file entries with GPU scaleX bars and click-to-queue fallback.'], 'Prevent default on dragOver and drop.'),
  'animata-card-spread': ui([...MOTION], ['Animate absolute card buttons across fan angles and x/y offsets with click-to-focus zIndex promotion.'], 'Honor reduced motion.'),
  'animata-reminder-scheduler': ui(['lucide-react'], ['Combine time slot radio buttons, Set-based weekday toggles, and immutable reminder list creation/deletion.'], 'Disable submit when zero days active.'),
  'smooth-animated-stepper': ui([...MOTION, 'lucide-react'], ['Pair clickable step pills, origin-left scaleX bar, and AnimatePresence panel slides with Back/Next/Finish flow.'], 'Reset cleanly on Restart.'),
  'smooth-barcode-scan': ui([...MOTION, 'lucide-react'], ['Render weighted vertical flex bars with repeating transform laser sweep during simulated async scan verification.'], 'Use Clipboard API safely.'),
  'kokonut-currency-transfer': ui(['lucide-react'], ['Compute unit ratio conversion from a RATES map with swap button flipping from/to state and confirmation toggle.'], 'Format values with tabular-nums.'),
  'kokonut-file-upload': ui(['lucide-react'], ['Track queued files with done/retry status, origin-left scaleX bars, retry transition, and item removal.'], 'Focus rings on icon buttons.'),
  'kokonut-activity-terrain': ui([], ['Generate 5 layered SVG ridge paths from Gaussian bump + sine wave seed with hover/click ridge selection.'], 'Use neutral and blue only.'),
  'cult-agent-suggest-card-stack': ui([...MOTION, 'lucide-react'], ['Step through suggestion items inside AnimatePresence mode="popLayout" counting accepted items with reset view.'], 'Honor reduced motion.'),
  'cult-canvas-fractal-grid': ui([...MOTION], ['Draw a 20px Canvas dot grid whose radius and blue alpha respond to pointer proximity and radial sine wave.'], 'Cancel RAF on unmount.'),
  'animata-content-scan': ui([...MOTION, 'lucide-react'], ['Sweep a transform-animated blue beam over rule rows flipping token verification badges on completion.'], 'Honor reduced motion.'),
  'smooth-ai-approval': ui(['lucide-react'], ['Switch between pending Approve/Deny controls and resolved confirmation banner with Reset action.'], 'Keep high contrast on dark command box.'),
  'smooth-breakable-vinyl': ui([...MOTION, 'lucide-react'], ['Spin a radial-gradient vinyl disc continuously via GPU rotate while pivoting a top-anchored tonearm spring.'], 'Honor reduced motion.'),
  'kokonut-liquid-gauge': ui([...MOTION], ['Clip an animated sine-wave SVG path inside a circular mask shifting its baseline vertically with a percentage range input.'], 'Honor reduced motion.'),
  'kokonut-patch-cable': ui([], ['Track active output selection and pair array rendering cubic-bezier SVG cords between left and right jack buttons.'], 'Support Clear reset.'),
  'kokonut-seat-map': ui([], ['Render grid seat buttons backed by Set selection and disabled occupied Set with live sorted summary footer.'], 'Provide clear aria-labels.'),
  'kokonut-timezone-planner': ui([], ['Convert scrubbed UTC hour against city offsets with modulo-24 wrapping and daytime window highlighting.'], 'Use tabular numerals.'),
  'cult-poll-widget': ui(['lucide-react'], ['Derive live option vote totals and percentages rendering origin-left scaleX bars behind radio-like option buttons.'], 'Keep pure neutral and blue ramp.'),
  'cult-three-d-carousel': ui([...MOTION, 'lucide-react'], ['Arrange cards around a rotateY/translateZ preserve-3d ring orbiting on step increments with spring damping.'], 'Set backfaceVisibility hidden.'),
  'animata-gauge-chart': ui([...MOTION], ['Map slider value to SVG strokeDashoffset and spring-rotated needle line over a semicircular track.'], 'Honor reduced motion.'),
  'smooth-coverflow-carousel': ui([...MOTION, 'lucide-react'], ['Tilt cards symmetrically around active index using perspective, rotateY, translateX, and spring scale transforms.'], 'Honor reduced motion.'),
  'kokonut-contact-sheet': ui(['lucide-react'], ['Render a 3x3 grid of selectable frame buttons backed by Set state and summary footer.'], 'Provide clear aria-labels.'),
  'kokonut-morph-popover': ui([...MOTION, 'lucide-react'], ['Swap compact trigger button and inline note form inside AnimatePresence mode="popLayout" with saved banner.'], 'Honor reduced motion.'),
  'kokonut-marking-menu': ui([...MOTION, 'lucide-react'], ['Place 6 radial action buttons at cos/sin polar offsets animating out from center on open toggle.'], 'Disable pointerEvents when closed.'),
  'kokonut-uptime-card': ui(['lucide-react'], ['Map 30 daily uptime objects to thin hoverable bar buttons displaying average and per-day SLA text.'], 'Use tabular numerals.'),
  'cult-rolling-number': ui([...MOTION], ['Split padded 4-digit string into individual AnimatePresence vertical rolling drum tiles.'], 'Clamp 0..9999.'),
  'cult-vote-tally': ui([...MOTION, 'lucide-react'], ['Sort items descending by vote count and animate rank swaps cleanly with Framer Motion layout prop.'], 'Update vote Set immutably.'),
  'cult-prompt-library': ui(['lucide-react'], ['Filter snippet cards by title/category/body and wire clipboard copy with timed check confirmation.'], 'Guard clipboard API.'),
  'animata-donut-chart': ui([], ['Compute SVG strokeDasharray and strokeDashoffset cumulatively per slice with interactive legend focus.'], 'Keep pure grey and blue ramp.'),
  'animata-commit-graph': ui([], ['Render bottom-aligned flex bars scaled with origin-bottom scaleY transforms and peak readout.'], 'Use tabular numerals.'),
  'smooth-detent-picker': ui([], ['Sync 21 clickable vertical notch buttons with a 5-step range slider and live px readout.'], 'Focus ring visible.'),
  'smooth-duration-picker': ui(['lucide-react'], ['Hold hours and minutes integers computing total minutes alongside +/- steppers and preset buttons.'], 'Clamp bounds safely.'),
  'twenty-first-command-menu': ui(['lucide-react'], ['Filter shortcut items live and display keyboard caps with a confirmation footer on selection.'], 'Use semantic button rows.'),
  'kokonut-morphic-navbar': ui([...MOTION], ['Share layoutId across pill nav buttons inside a floating rounded-full bar.'], 'Set aria-current page.'),
  'kokonut-team-selector': ui(['lucide-react'], ['Toggle dropdown menu backed by selected team state displaying monograms and checkmark.'], 'Focus ring visible.'),
  'kokonut-slide-to-confirm': ui(['lucide-react'], ['Overlay an accessible range input over a custom rail translating a circular knob and scaleX fill bar.'], 'Provide Reset button.'),
  'kokonut-smooth-drawer': ui([...MOTION, 'lucide-react'], ['Animate bottom sheet translateY and dim backdrop inside AnimatePresence within a clipped container.'], 'Honor reduced motion.'),
  'kokonut-metric-card': ui([], ['Switch between range datasets updating tabular total, delta badge, and inline SVG polyline path.'], 'Pure grey and blue only.'),
  'cult-timer': ui(['lucide-react'], ['Run a 1-second interval decrementing seconds left and updating SVG circle strokeDashoffset.'], 'Clear interval on unmount.'),
  'cult-speech-bubble': ui(['lucide-react'], ['Append quick-reply chip strings to a bounded messages array rendered as aligned chat bubbles.'], 'Use distinct left/right radii.'),
  'cult-side-panel': ui([...MOTION, 'lucide-react'], ['Slide inspector aside via transform x inside AnimatePresence alongside a main workspace column.'], 'Honor reduced motion.'),
  'cult-halo-toast': ui([...MOTION, 'lucide-react'], ['Mount toast banner with soft blue box-shadow halo inside AnimatePresence with re-trigger button.'], 'Honor reduced motion.'),
  'animata-ring-chart': ui([], ['Render concentric SVG circles rotated -90deg adjusting opacity on legend or ring hover.'], 'Use neutral and blue ramp.'),
  'animata-flip-card': ui([...MOTION], ['Rotate button container 180deg along Y axis with preserve-3d and hidden backface visibility on both faces.'], 'Honor reduced motion.'),
  'animata-subscribe-card': ui(['lucide-react'], ['Swap inline email form into confirmation banner with Check icon after valid submit.'], 'Mark email required.'),
  'smooth-animated-tags': ui([...MOTION, 'lucide-react'], ['Render selected chips inside AnimatePresence popLayout alongside remaining suggested tag buttons.'], 'Update arrays immutably.'),
  'smooth-app-download-stack': ui([...MOTION, 'lucide-react'], ['Stack platform cards using animated y/scale/opacity offsets toggled from the header button.'], 'Focus rings visible.'),
  'twenty-first-pricing-card': ui(['lucide-react'], ['Toggle yearly boolean updating displayed tabular price and billing interval badge.'], 'Keep high contrast.'),
  'glass-dropdown-menu': ui([...MOTION, 'lucide-react'], ['Expand a top-anchored menu panel below a pill trigger with a small connecting bridge element, staggered row reveals, outside-click and Escape listeners.'], 'Honor reduced motion.'),
  'glass-menu': ui([...MOTION, 'lucide-react'], ['Swap round ellipsis trigger and nested menu panel inside AnimatePresence mode="popLayout" supporting checkbox, radio submenu drill-in, and Escape handling.'], 'Keep high contrast.'),
  'glass-sweep': ui([...MOTION, 'lucide-react'], ['Trigger an async pending phase before scaling a radial gradient wave band over the stage to transition state cleanly.'], 'Skip wave animation under reduced motion.'),
  'glass-lens': ui([...MOTION], ['Share a Framer Motion layoutId pill across radiogroup buttons with subtle scale emphasis on the active label.'], 'Expose aria-checked states.'),
  'glass-popup': ui([...MOTION, 'lucide-react'], ['Switch initial transform presets across stretch, morph, and grow modes driving AnimatePresence spring openings.'], 'Set matching transformOrigin per mode.'),
  'glass-surface-provider': ui([], ['Share liquid/frosted/hybrid material selection via React Context mapping blur, opacity, and border tokens onto child glass cards.'], 'Test against high-contrast stripes.'),
  'glass-layer': ui([...MOTION], ['Track pointer coordinates as percentages updating a radial specular highlight gradient across a frosted overlay card.'], 'Clamp pointer reads cleanly.'),
  'glass-tuner': ui(['lucide-react'], ['Bind range sliders and bend mode tabs to inline backdropFilter, backgroundColor, and borderColor on a live preview with copyable CSS output.'], 'Guard Clipboard API.'),
  'glass-button-pull': ui([...MOTION, 'lucide-react'], ['Capture pointer deltas into spring-backed x/y motion values mapped via useTransform into volume-preserving scaleX/scaleY stretch over a 49-tick ruler.'], 'Set touchAction none on draggable buttons.'),
  'glass-button-group-split': ui(['lucide-react'], ['Group split buttons, vertical hairlines, branch readout text, and sm/md/lg height tiers inside one rounded-full backdrop-blur pill.'], 'Focus rings inset cleanly.'),
  'glass-accordion-tiles': ui([...MOTION, 'lucide-react'], ['Animate rounded tile separation with Framer Motion layout and transition answers from subtle blur to sharp inside AnimatePresence.'], 'Honor reduced motion.'),
  'glass-dialog-alert': ui([...MOTION, 'lucide-react'], ['Render modal alertdialog overlay with icon badge, Don\'t ask again checkbox, and Cancel-first autoFocus button.'], 'Handle suppression state cleanly.'),
  'glass-dialog-stack': ui([...MOTION, 'lucide-react'], ['Stack primary, secondary destructive, and Cancel buttons vertically inside a frosted alertdialog sheet.'], 'Surface chosen action label after close.'),
  'glass-slide-to-confirm-mirror': ui(['lucide-react'], ['Pair a live HH:MM interval clock and Snooze button with a bare range-backed slide track whose knob wears a top accent reflection shadow.'], 'Clear clock interval on unmount.'),
  'glass-tabs-vertical': ui([...MOTION, 'lucide-react'], ['Arrange tablist vertically with a shared layoutId glass lens beside an active tool detail card.'], 'Set aria-orientation vertical.'),
  'glass-carousel-vertical': ui([...MOTION, 'lucide-react'], ['Offset stacked vertical slide buttons by index delta applying blur/scale/opacity falloff with optional interval auto-advance.'], 'Honor reduced motion.'),
  'glass-badge-dock': ui([...MOTION, 'lucide-react'], ['Position a pill badge off a dock button corner sweeping a repeating transform sheen whose duration tightens on hover.'], 'Honor reduced motion.'),
  'glass-wave-canvas': ui([...MOTION, 'lucide-react'], ['Draw layered sine/cosine filled ribbons and thin white rim strokes onto dark Canvas 2D with pause and amplitude controls.'], 'Cancel animationFrame on unmount.'),
  'toolbar-dynamic': ui([...MOTION, 'lucide-react'], ['Wrap icon actions and search input in motion.div layout with AnimatePresence popLayout and focus the input on open.'], 'Keep focus rings instant.'),
  'toolbar-expandable': ui([...MOTION, 'lucide-react'], ['Render a detail panel in AnimatePresence above a toolbar row whose active button shares a layoutId pill background.'], 'Use role toolbar and aria-pressed.'),
  'coss-label': ui([], ['Pair useId htmlFor label with input state toggles for required, disabled, and inline invalid feedback.'], 'Use pure semantic tokens.'),
  'coss-separator': ui([], ['Render role="separator" hairline dividers with aria-orientation switching horizontal labeled rows and vertical bars.'], 'Use border tokens.'),
  'magic-animated-circular-progress-bar': ui(MOTION, ['Animate SVG circle strokeDashoffset using spring transition based on percentage presets with centered tabular text.'], 'Keep strokeLinecap round.'),
  'magic-client-tweet-card': ui([...MOTION, 'lucide-react'], ['Compose a monochrome social card with whileTap spring buttons incrementing like, repost, and bookmark states.'], 'Use cat library copy.'),
  'magic-cool-mode': ui([...MOTION, 'lucide-react'], ['Spawn bounded radial motion.span dots on press and prune completed bursts after 750ms.'], 'Restrict dot hues to neutral and accent blue.'),
  'magic-floating-3d-particles': ui([], ['Project 3D x/y/z points onto Canvas 2D using focal scale and pointer parallax offset inside requestAnimationFrame.'], 'Respect prefers-reduced-motion.'),
  'magic-card': ui([], ['Track local pointer coordinates and position a radial-gradient sheen layer over a neutral bordered card.'], 'Use color-mix with --component-accent.'),
  'magic-neon-gradient-card': ui(MOTION, ['Layer a blurred linear-gradient breathing border behind a solid surface card with subtle and bright intensity toggle.'], 'Avoid purple-to-blue gradients.'),
  'magic-number-ticker': ui([], ['Ease numeric changes with cubic-out interpolation via requestAnimationFrame and a ref storing current displayed integer.'], 'Honor reduced motion.'),
  'magic-pointer': ui([...MOTION, 'lucide-react'], ['Bind useSpring x/y values to container pointer coordinates and render a non-interactive follower pill while hovered.'], 'Hide cleanly on pointer leave.'),
  'magic-ripple-button-shader': ui(MOTION, ['Capture click coordinates relative to button rect and animate expanding concentric circle and ring layers.'], 'Prune finished ripples cleanly.'),
  'magic-scroll-based-velocity': ui(MOTION, ['Animate two duplicated text tracks with opposing linear x keyframes whose duration scales from a range slider.'], 'Add Flip direction toggle.'),
  'magic-text-animate': ui([...MOTION, 'lucide-react'], ['Split phrase into staggered motion.span words switching initial blur, slide, or scale presets keyed by replay count.'], 'Use cat library phrasing.'),
  'twenty-first-hover-card': ui(MOTION, ['Show a spring-positioned preview card in AnimatePresence on hover, focus, or click with an interactive follow toggle.'], 'Close smoothly on leave.'),
  'twenty-first-link-preview': ui([...MOTION, 'lucide-react'], ['Float an AnimatePresence preview card above inline link buttons switching content per active link key.'], 'Keep preview non-blocking.'),
  'twenty-first-navigation-menu': ui([...MOTION, 'lucide-react'], ['Use a shared layoutId pill across nav triggers paired with AnimatePresence mode="wait" dropdown panels.'], 'Close on pointer leave.'),
  'twenty-first-loading-spinner': ui(MOTION, ['Render ring, bouncing dots, and scaling bars loaders inside role="status" with variant switcher pills.'], 'Use transform and opacity only.'),
  'twenty-first-skeletons': ui(MOTION, ['Pulse neutral rounded placeholders using opacity keyframes and provide a toggle to inspect resolved content.'], 'Honor reduced motion.'),
  'kokonut-ai-prompt': ui([...MOTION, 'lucide-react'], ['Build a form card with removable chip, textarea, model cycle pill, and whileTap send button.'], 'Keep cat library placeholder.'),
  'kokonut-ai-sources': ui([...MOTION, 'lucide-react'], ['Toggle citation cards inside AnimatePresence expanding excerpts for the active source index.'], 'Use tabular relevance scores.'),
  'kokonut-ai-translate': ui(['lucide-react'], ['Pair two language selects with a swap button and clipboard copy state confirmation.'], 'Handle clipboard errors silently.'),
  'kokonut-ai-todo': ui([...MOTION, 'lucide-react'], ['Track completion ratio with origin-left scaleX spring bar above toggleable list items and add form.'], 'Keep accessible aria-pressed.'),
  'kokonut-ai-token-alternatives': ui([], ['Store active token index and chosen words array; render ranked probability bars replacing the selected token on click.'], 'Use tabular percentages.'),
  'kokonut-apple-activity-card': ui(MOTION, ['Render three concentric SVG circles animating strokeDashoffset with springs from a toggleable scale multiplier.'], 'Rotate SVG -90deg.'),
  'kokonut-helpful-rating': ui([...MOTION, 'lucide-react'], ['Track up/down vote state and reveal quick reason chips in AnimatePresence when vote is down.'], 'Keep neutral + blue tokens.'),
  'kokonut-synced-transcript': ui(['lucide-react'], ['Advance active line index on an interval while playing and let clicking any row seek directly.'], 'Clear interval on unmount.'),
  'cult-analytics-chart': ui(MOTION, ['Render bottom-aligned flex bar buttons animating scaleY with origin-bottom springs across selectable ranges.'], 'Keep active readout synced.'),
  'cult-morph-surface': ui([...MOTION, 'lucide-react'], ['Swap compact trigger pill and composer form inside AnimatePresence popLayout with shared layout transitions.'], 'Reset cleanly on submit.'),
  'cult-security-checkpoint': ui([...MOTION, 'lucide-react'], ['Step through an ordered checklist updating icon badge and row indicators to verified accent state.'], 'Offer replay after completion.'),
  'cult-wizard-expandable': ui([...MOTION], ['Animate step cards inside AnimatePresence mode="wait" controlled by clickable progress bars and Next/Back buttons.'], 'Disable Back at step 0.'),
  'cult-merging-bubbles': ui(MOTION, ['Filter three motion.circle nodes through SVG feGaussianBlur + feColorMatrix alpha threshold to create gooey merging.'], 'Keep unique filter id.'),
  'cult-loading-carousel': ui(MOTION, ['Rotate status strings on an interval inside AnimatePresence mode="wait" with blur-fade y transitions.'], 'Clear interval on unmount.'),
  'cult-terminal-animation': ui(['lucide-react'], ['Increment visible line count via chained setTimeout inside useEffect with a Replay reset button.'], 'Clear timeout on unmount.'),
  'cult-texture-card': ui([], ['Swap repeating CSS radial/linear background textures beneath a frosted inner card using neutral tokens.'], 'Keep accessible aria-pressed.'),
  'kokonut-action-search-bar': ui([...MOTION, 'lucide-react'], ['Filter action rows in useMemo inside AnimatePresence showing badge tags and triggered banner.'], 'Keep keyboard focus rings.'),
  'kokonut-ai-inline-edit': ui(['lucide-react'], ['Swap prose text across original and rewrite modes via pill buttons and reset control.'], 'Preserve min-height.'),
  'kokonut-ai-message-queue': ui([...MOTION, 'lucide-react'], ['Animate prompt rows with layout prop supporting promote-to-front, dispatch-next, and refill.'], 'Keep accessible labels.'),
  'kokonut-ai-redact': ui(['lucide-react'], ['Toggle inline secret spans between opaque mask background and highlighted readable accent text.'], 'Mark masked text select-none.'),
  'kokonut-ai-stack-trace': ui(['lucide-react'], ['Render accordion stack frame rows displaying monospace function names, file refs, and expanded notes.'], 'Use clean hairline dividers.'),
  'cult-ai-blob-warp': ui(MOTION, ['Animate layered organic border-radius divs with scale and rotation periods keyed to assistant state.'], 'Use accent blue only.'),
  'cult-halo-progress': ui(MOTION, ['Scale an origin-left progress bar via spring with subtle accent box-shadow controlled by milestone pills.'], 'Use tabular numerals.'),
  'cult-halo-switch': ui(MOTION, ['Render accessible role="switch" tracks sliding white thumbs via Framer Motion layout spring.'], 'Match dark/light contrast.'),
  'cult-halo-segmented': ui(MOTION, ['Wrap role="radio" buttons in a halo-ringed pill track sharing a layoutId active thumb.'], 'Set aria-checked.'),
  'cult-copy-button': ui([...MOTION, 'lucide-react'], ['Swap Copy and Check icons inside AnimatePresence mode="wait" beside a monospace install command.'], 'Handle clipboard fallback.'),
  'animata-slide-arrow-button': ui(['lucide-react'], ['Scale a left-anchored fill overlay on group-hover while inverting label and circular arrow colors.'], 'Use transform scaleX only.'),
  'animata-status-button': ui([...MOTION, 'lucide-react'], ['Transition idle, spinner, and check labels inside AnimatePresence mode="wait" with cleanup timeouts.'], 'Clear timers on unmount.'),
  'animata-animated-follow-button': ui([...MOTION, 'lucide-react'], ['Pair a whileTap spring toggle button with a tabular follower count that increments while active.'], 'Use aria-pressed.'),
  'animata-github-card-skew': ui(['lucide-react'], ['Compute normalized pointer offsets to apply rotateX/rotateY transforms inside a 900px perspective wrapper.'], 'Reset cleanly on leave.'),
  'animata-comment-reply-card': ui(['lucide-react'], ['Render a bordered comment header, upvote toggle, indented reply list, and live form submission.'], 'Use cat library text.'),
  'smooth-ai-task-list': ui(['lucide-react'], ['Advance active task index via timeout effect showing check, spinner, or ring status per row.'], 'Clear timeout on unmount.'),
  'smooth-animated-avatar-group': ui(MOTION, ['Fan overlapping circular buttons outward with spring margin and lift on hover while printing the active name.'], 'Hide tooltip cleanly on leave.'),
  'smooth-aperture-blur-transition': ui(MOTION, ['Animate slide swaps inside AnimatePresence mode="wait" using blur, scale, and opacity transitions.'], 'Honor reduced motion.'),
  'smooth-assembly-loader': ui(MOTION, ['Stagger scale and opacity keyframes across a 3x3 grid of rounded tiles with a Pause/Resume toggle.'], 'Mark role="status".'),
  'smooth-backplate-composer': ui(['lucide-react'], ['Nest a bordered surface textarea card inside a recessed sunken shell holding tone pills and Post button.'], 'Show live char count.'),
  'kokonut-ai-attachment': ui([...MOTION, 'lucide-react'], ['Render removable file pills inside AnimatePresence layout with an Add file action button.'], 'Keep accessible remove labels.'),
  'kokonut-ai-autocomplete': ui([], ['Display committed text in primary color and inline ghost completion in subtle color with Accept/Reset buttons.'], 'Preserve clear contrast.'),
  'kokonut-ai-code-run': ui(['lucide-react'], ['Pair a monospace code preview with Run/Clear controls toggling a sunken stdout panel.'], 'Keep neutral + blue accent.'),
  'kokonut-ai-handoff': ui([...MOTION, 'lucide-react'], ['Flip highlighted pill styling between two agent roles and update the summary note on click.'], 'Use spring arrow nudge.'),
  'kokonut-ai-music': ui([...MOTION, 'lucide-react'], ['Animate equalizer bar scaleY transforms on infinite repeat while playing plus an accessible range scrubber.'], 'Honor reduced motion.'),
  'kokonut-ai-schedule': ui(['lucide-react'], ['Display time slot buttons updating active schedule readout alongside a Pause/Resume toggle.'], 'Use tabular numerals.'),
  'kokonut-ai-send': ui([...MOTION, 'lucide-react'], ['Morph send pill icon and label briefly into confirmation state with timeout reset.'], 'Use spring icon scale.'),
  'kokonut-ai-text-loading': ui(MOTION, ['Rotate status labels inside AnimatePresence mode="wait" on an interval inside role="status".'], 'Clear interval on unmount.'),
  'gyroscope-cursor': ui([], [
    'Track pointer position and velocity inside a single requestAnimationFrame loop stored in a ref so moving the cursor never triggers React re-renders.',
    'Compute the travel heading with Math.atan2(vy, vx) * (180 / Math.PI) + 90 only when speed passes a small deadzone (0.35 px/frame), preventing idle jitter.',
    'Unwrap angular deltas using ((((target - current) % 360) + 540) % 360) - 180 so crossing the 180/-180 seam always rotates along the shortest arc.',
    'Add gentle velocity-scaled stretch along the arrow axis paired with inverse-sqrt width squash for volume preservation, plus a tactile press scale (0.84) on pointer down.',
    'Draw a crisp SVG arrow using --text-primary, --surface stroke, and optional --component-accent tip; optionally attach a live tabular degree pill (000°-359°).',
    'Support both container-scoped tracking and global viewport tracking, and bail out cleanly on (pointer: coarse) and prefers-reduced-motion: reduce.',
  ], 'Never spin 359 degrees backwards when crossing north, and keep the cursor layer aria-hidden with pointer-events: none.'),
  'lw-3d-animated-pin': ui(['framer-motion', 'lucide-react'], ['Build 3D Animated Pin inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-arc-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Arc Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-bend-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Bend Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-cards-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Cards Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-holographic-deck': ui(['framer-motion', 'lucide-react'], ['Build 3D Holographic Deck inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-hover-gallery': ui(['framer-motion', 'lucide-react'], ['Build 3D Hover Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-image-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Image Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-image-gallery': ui(['framer-motion', 'lucide-react'], ['Build 3D Image Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-image-pageflip': ui(['framer-motion', 'lucide-react'], ['Build 3D Image Pageflip inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-image-ring': ui(['framer-motion', 'lucide-react'], ['Build 3D Image Ring inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-image-slider': ui(['framer-motion', 'lucide-react'], ['Build 3D Image Slider inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-marquee': ui(['framer-motion', 'lucide-react'], ['Build 3D Marquee inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-marquee-with-custom-components': ui(['framer-motion', 'lucide-react'], ['Build 3D Marquee With Custom Components inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-model-viewer': ui(['framer-motion', 'lucide-react'], ['Build 3D Model Viewer inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-perspective-card': ui(['framer-motion', 'lucide-react'], ['Build 3D Perspective Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-rotating-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Rotating Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-scroll-trigger': ui(['framer-motion', 'lucide-react'], ['Build 3D Scroll Trigger inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-showcase-carousel': ui(['framer-motion', 'lucide-react'], ['Build 3D Showcase Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-slider': ui(['framer-motion', 'lucide-react'], ['Build 3D Slider inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-smokey-frame': ui(['framer-motion', 'lucide-react'], ['Build 3D Smokey Frame inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-3d-twisting-gallery': ui(['framer-motion', 'lucide-react'], ['Build 3D Twisting Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-accordion': ui(['framer-motion', 'lucide-react'], ['Build Accordion inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-add-to-cart-button': ui(['framer-motion', 'lucide-react'], ['Build Add To Cart Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-aurora-blob': ui(['framer-motion', 'lucide-react'], ['Build AI Aurora Blob inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-code-block': ui(['framer-motion', 'lucide-react'], ['Build AI Code Block inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-fluid-blob': ui(['framer-motion', 'lucide-react'], ['Build AI Fluid Blob inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-gooey-blob': ui(['framer-motion', 'lucide-react'], ['Build AI Gooey Blob inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-loading-state': ui(['framer-motion', 'lucide-react'], ['Build AI Loading State inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-prompt': ui(['framer-motion', 'lucide-react'], ['Build AI Prompt inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-prompt-bar': ui(['framer-motion', 'lucide-react'], ['Build AI Prompt Bar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-sidebar': ui(['framer-motion', 'lucide-react'], ['Build AI Sidebar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ai-usage-chart': ui(['framer-motion', 'lucide-react'], ['Build AI Usage Chart inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-alert': ui(['framer-motion', 'lucide-react'], ['Build Alert inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-alert-dialog': ui(['framer-motion', 'lucide-react'], ['Build Alert Dialog inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-angled-slider': ui(['framer-motion', 'lucide-react'], ['Build Angled Slider inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-blob-background': ui(['framer-motion', 'lucide-react'], ['Build Animated Blob Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-bubble-particles': ui(['framer-motion', 'lucide-react'], ['Build Animated Bubble Particles inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-cart-button': ui(['framer-motion', 'lucide-react'], ['Build Animated Cart Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-copy-button': ui(['framer-motion', 'lucide-react'], ['Build Animated Copy Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-fire-glow': ui(['framer-motion', 'lucide-react'], ['Build Animated Fire Glow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-flow': ui(['framer-motion', 'lucide-react'], ['Build Animated Flow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-glassy': ui(['framer-motion', 'lucide-react'], ['Build Animated Glassy inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-grain': ui(['framer-motion', 'lucide-react'], ['Build Animated Grain inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-meteors-link': ui(['framer-motion', 'lucide-react'], ['Build Animated Meteors Link inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-notification': ui(['framer-motion', 'lucide-react'], ['Build Animated Notification inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-ocean-waves': ui(['framer-motion', 'lucide-react'], ['Build Animated Ocean Waves inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-particles': ui(['framer-motion', 'lucide-react'], ['Build Animated Particles inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-prism': ui(['framer-motion', 'lucide-react'], ['Build Animated Prism inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-range-input': ui(['framer-motion', 'lucide-react'], ['Build Animated Range Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-tooltip': ui(['framer-motion', 'lucide-react'], ['Build Animated Tooltip inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-veil': ui(['framer-motion', 'lucide-react'], ['Build Animated Veil inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-animated-wave': ui(['framer-motion', 'lucide-react'], ['Build Animated Wave inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-antigravity-background': ui(['framer-motion', 'lucide-react'], ['Build Antigravity Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-apple-dock': ui(['framer-motion', 'lucide-react'], ['Build Apple Dock inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ascii-wave': ui(['framer-motion', 'lucide-react'], ['Build ASCII Wave inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-aspect-ratio': ui(['framer-motion', 'lucide-react'], ['Build Aspect Ratio inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-aurora-background': ui(['framer-motion', 'lucide-react'], ['Build Aurora Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-aurora-shader': ui(['framer-motion', 'lucide-react'], ['Build Aurora Shader inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-aurora-text-effect': ui(['framer-motion', 'lucide-react'], ['Build Aurora Text Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-avatar': ui(['framer-motion', 'lucide-react'], ['Build Avatar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-badge': ui(['framer-motion', 'lucide-react'], ['Build Badge inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-badge-burst': ui(['framer-motion', 'lucide-react'], ['Build Badge Burst inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-beam-circle': ui(['framer-motion', 'lucide-react'], ['Build Beam Circle inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-beam-flow': ui(['framer-motion', 'lucide-react'], ['Build Beam Flow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-beam-grid-background': ui(['framer-motion', 'lucide-react'], ['Build Beam Grid Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-bend-wall': ui(['framer-motion', 'lucide-react'], ['Build Bend Wall inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-bento-grid': ui(['framer-motion', 'lucide-react'], ['Build Bento Grid inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-bookmark-button': ui(['framer-motion', 'lucide-react'], ['Build Bookmark Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-border-beam': ui(['framer-motion', 'lucide-react'], ['Build Border Beam inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-breadcrumb': ui(['framer-motion', 'lucide-react'], ['Build Breadcrumb inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-button': ui(['framer-motion', 'lucide-react'], ['Build Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-calendar': ui(['framer-motion', 'lucide-react'], ['Build Calendar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-canvas-confetti-cursor': ui(['framer-motion', 'lucide-react'], ['Build Canvas Confetti Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-card': ui(['framer-motion', 'lucide-react'], ['Build Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-card-stack': ui(['framer-motion', 'lucide-react'], ['Build Card Stack inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-carousel': ui(['framer-motion', 'lucide-react'], ['Build Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-celestial-rays': ui(['framer-motion', 'lucide-react'], ['Build Celestial Rays inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-chain-carousel': ui(['framer-motion', 'lucide-react'], ['Build Chain Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-chart': ui(['framer-motion', 'lucide-react'], ['Build Chart inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-checkbox': ui(['framer-motion', 'lucide-react'], ['Build Checkbox inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cinematic-scroll': ui(['framer-motion', 'lucide-react'], ['Build Cinematic Scroll inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-circular-carousel': ui(['framer-motion', 'lucide-react'], ['Build Circular Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-code-hover-cards': ui(['framer-motion', 'lucide-react'], ['Build Code Hover Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-collapsible': ui(['framer-motion', 'lucide-react'], ['Build Collapsible inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-command': ui(['framer-motion', 'lucide-react'], ['Build Command inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-component-showcase': ui(['framer-motion', 'lucide-react'], ['Build Component Showcase inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-confetti-button': ui(['framer-motion', 'lucide-react'], ['Build Confetti Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-connection-graph': ui(['framer-motion', 'lucide-react'], ['Build Connection Graph inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-contact-card-stack': ui(['framer-motion', 'lucide-react'], ['Build Contact Card Stack inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-container-scroll': ui(['framer-motion', 'lucide-react'], ['Build Container Scroll inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-context-menu': ui(['framer-motion', 'lucide-react'], ['Build Context Menu inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cool-bento-effect': ui(['framer-motion', 'lucide-react'], ['Build Cool Bento Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cool-slide-gallery': ui(['framer-motion', 'lucide-react'], ['Build Cool Slide Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cool-theme-toggle': ui(['framer-motion', 'lucide-react'], ['Build Cool Theme Toggle inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-copy-button': ui(['framer-motion', 'lucide-react'], ['Build Copy Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cosmic-dust': ui(['framer-motion', 'lucide-react'], ['Build Cosmic Dust inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cosmic-singularity-background': ui(['framer-motion', 'lucide-react'], ['Build Cosmic Singularity Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-count-up': ui(['framer-motion', 'lucide-react'], ['Build Count Up inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cube-volume-background': ui(['framer-motion', 'lucide-react'], ['Build Cube Volume Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-cyber-hive-background': ui(['framer-motion', 'lucide-react'], ['Build Cyber Hive Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-delete-button': ui(['framer-motion', 'lucide-react'], ['Build Delete Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dialog': ui(['framer-motion', 'lucide-react'], ['Build Dialog inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-direction-aware-hover': ui(['framer-motion', 'lucide-react'], ['Build Direction Aware Hover inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dock': ui(['framer-motion', 'lucide-react'], ['Build Dock inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dot-grid-background': ui(['framer-motion', 'lucide-react'], ['Build Dot Grid Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dot-pattern': ui(['framer-motion', 'lucide-react'], ['Build Dot Pattern inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-download-button': ui(['framer-motion', 'lucide-react'], ['Build Download Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-drag-order-list': ui(['framer-motion', 'lucide-react'], ['Build Drag Order List inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-draggable-reorder-list': ui(['framer-motion', 'lucide-react'], ['Build Draggable Reorder List inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-drawer': ui(['framer-motion', 'lucide-react'], ['Build Drawer inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dropdown-menu': ui(['framer-motion', 'lucide-react'], ['Build Dropdown Menu inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dynamic-island': ui(['framer-motion', 'lucide-react'], ['Build Dynamic Island inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-dynamic-navigation': ui(['framer-motion', 'lucide-react'], ['Build Dynamic Navigation inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-electro-background': ui(['framer-motion', 'lucide-react'], ['Build Electro Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-electro-border': ui(['framer-motion', 'lucide-react'], ['Build Electro Border inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ether-waves-background': ui(['framer-motion', 'lucide-react'], ['Build Ether Waves Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-evervault-card': ui(['framer-motion', 'lucide-react'], ['Build Evervault Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-exclusive-tab': ui(['framer-motion', 'lucide-react'], ['Build Exclusive Tab inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-expandable-search': ui(['framer-motion', 'lucide-react'], ['Build Expandable Search inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-expandable-search-bar': ui(['framer-motion', 'lucide-react'], ['Build Expandable Search Bar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-expandable-speed-dial': ui(['framer-motion', 'lucide-react'], ['Build Expandable Speed Dial inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fall-beam-background': ui(['framer-motion', 'lucide-react'], ['Build Fall Beam Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-falling-sections': ui(['framer-motion', 'lucide-react'], ['Build Falling Sections inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fancy-cards': ui(['framer-motion', 'lucide-react'], ['Build Fancy Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-feature-folders': ui(['framer-motion', 'lucide-react'], ['Build Feature Folders inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-feedback-widget': ui(['framer-motion', 'lucide-react'], ['Build Feedback Widget inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-file-upload': ui(['framer-motion', 'lucide-react'], ['Build File Upload inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fire-shader': ui(['framer-motion', 'lucide-react'], ['Build Fire Shader inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-flip-words': ui(['framer-motion', 'lucide-react'], ['Build Flip Words inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-floating-label-input': ui(['framer-motion', 'lucide-react'], ['Build Floating Label Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fluid-action-panel': ui(['framer-motion', 'lucide-react'], ['Build Fluid Action Panel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fluid-button': ui(['framer-motion', 'lucide-react'], ['Build Fluid Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fluid-chrome-background': ui(['framer-motion', 'lucide-react'], ['Build Fluid Chrome Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-fly-through-tunnel': ui(['framer-motion', 'lucide-react'], ['Build Fly Through Tunnel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-flying-bird-3d': ui(['framer-motion', 'lucide-react'], ['Build Flying Bird 3D inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-focus-cards': ui(['framer-motion', 'lucide-react'], ['Build Focus Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-focused-3d-marquee': ui(['framer-motion', 'lucide-react'], ['Build Focused 3D Marquee inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-forge-text': ui(['framer-motion', 'lucide-react'], ['Build Forge Text inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-form': ui(['framer-motion', 'lucide-react'], ['Build Form inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glass-coin-carousel': ui(['framer-motion', 'lucide-react'], ['Build Glass Coin Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glass-folder': ui(['framer-motion', 'lucide-react'], ['Build Glass Folder inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glass-metal-button': ui(['framer-motion', 'lucide-react'], ['Build Glass Metal Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glitch-button': ui(['framer-motion', 'lucide-react'], ['Build Glitch Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-globe': ui(['framer-motion', 'lucide-react'], ['Build Globe inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glowing-background': ui(['framer-motion', 'lucide-react'], ['Build Glowing Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glowing-cards': ui(['framer-motion', 'lucide-react'], ['Build Glowing Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glowing-lights': ui(['framer-motion', 'lucide-react'], ['Build Glowing Lights inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-glowing-lines': ui(['framer-motion', 'lucide-react'], ['Build Glowing Lines inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-gooey-cursor': ui(['framer-motion', 'lucide-react'], ['Build Gooey Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-gooey-text': ui(['framer-motion', 'lucide-react'], ['Build Gooey Text inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-gradient-background': ui(['framer-motion', 'lucide-react'], ['Build Gradient Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-gradient-bars': ui(['framer-motion', 'lucide-react'], ['Build Gradient Bars inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-gradient-btn-home': ui(['framer-motion', 'lucide-react'], ['Build Gradient Btn Home inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-gradient-button': ui(['framer-motion', 'lucide-react'], ['Build Gradient Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-grain-carousel': ui(['framer-motion', 'lucide-react'], ['Build Grain Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-grain-cursor': ui(['framer-motion', 'lucide-react'], ['Build Grain Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-grid-dot-backgrounds': ui(['framer-motion', 'lucide-react'], ['Build Grid Dot Backgrounds inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-halo-gallery': ui(['framer-motion', 'lucide-react'], ['Build Halo Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-hamburger-menu-overlay': ui(['framer-motion', 'lucide-react'], ['Build Hamburger Menu Overlay inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-hanging-id-card': ui(['framer-motion', 'lucide-react'], ['Build Hanging ID Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-helix-carousel': ui(['framer-motion', 'lucide-react'], ['Build Helix Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-hell-background': ui(['framer-motion', 'lucide-react'], ['Build Hell Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-hero-parallax': ui(['framer-motion', 'lucide-react'], ['Build Hero Parallax inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-holo-button': ui(['framer-motion', 'lucide-react'], ['Build Holo Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-holographic-wave': ui(['framer-motion', 'lucide-react'], ['Build Holographic Wave inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-horizontal-scroll': ui(['framer-motion', 'lucide-react'], ['Build Horizontal Scroll inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-hover-card': ui(['framer-motion', 'lucide-react'], ['Build Hover Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-image-reveal': ui(['framer-motion', 'lucide-react'], ['Build Image Reveal inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-image-sliding-marquee': ui(['framer-motion', 'lucide-react'], ['Build Image Sliding Marquee inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-image-trail-effect': ui(['framer-motion', 'lucide-react'], ['Build Image Trail Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-in-view-stagger': ui(['framer-motion', 'lucide-react'], ['Build In View Stagger inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-infinite-drift': ui(['framer-motion', 'lucide-react'], ['Build Infinite Drift inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-infinite-drift-2': ui(['framer-motion', 'lucide-react'], ['Build Infinite Drift 2 inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-infinite-webgl-scroll': ui(['framer-motion', 'lucide-react'], ['Build Infinite WebGL Scroll inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-input': ui(['framer-motion', 'lucide-react'], ['Build Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-input-otp': ui(['framer-motion', 'lucide-react'], ['Build Input OTP inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-interactive-card': ui(['framer-motion', 'lucide-react'], ['Build Interactive Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-interactive-card-gallery': ui(['framer-motion', 'lucide-react'], ['Build Interactive Card Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-interactive-gradient-card': ui(['framer-motion', 'lucide-react'], ['Build Interactive Gradient Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-interactive-grid-background': ui(['framer-motion', 'lucide-react'], ['Build Interactive Grid Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-invoice-printer': ui(['framer-motion', 'lucide-react'], ['Build Invoice Printer inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-iphone16-pro': ui(['framer-motion', 'lucide-react'], ['Build Iphone16 Pro inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-kinetic-flow-field': ui(['framer-motion', 'lucide-react'], ['Build Kinetic Flow Field inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-knowledge-convergence': ui(['framer-motion', 'lucide-react'], ['Build Knowledge Convergence inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-label': ui(['framer-motion', 'lucide-react'], ['Build Label inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-layout-grid': ui(['framer-motion', 'lucide-react'], ['Build Layout Grid inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-lens': ui(['framer-motion', 'lucide-react'], ['Build Lens inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-like-button': ui(['framer-motion', 'lucide-react'], ['Build Like Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-fluid': ui(['framer-motion', 'lucide-react'], ['Build Liquid Fluid inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-alert': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Alert inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-alert-dialog': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Alert Dialog inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-avatar': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Avatar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-background': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-badge': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Badge inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-button': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-card': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-chart': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Chart inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-checkbox': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Checkbox inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-collapsible': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Collapsible inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-control-center': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Control Center inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-date-picker': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Date Picker inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-dialog': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Dialog inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-input': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-input-otp': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Input OTP inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-menu': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Menu inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-navbar': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Navbar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-panel': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Panel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-segmented-control': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Segmented Control inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-select': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Select inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-slider': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Slider inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-slider-panel': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Slider Panel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-switch': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Switch inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-tab-bar': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Tab Bar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-glass-weather-widget': ui(['framer-motion', 'lucide-react'], ['Build Liquid Glass Weather Widget inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-liquid-surface': ui(['framer-motion', 'lucide-react'], ['Build Liquid Surface inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-looping-words': ui(['framer-motion', 'lucide-react'], ['Build Looping Words inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-magic-card': ui(['framer-motion', 'lucide-react'], ['Build Magic Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-magic-loader': ui(['framer-motion', 'lucide-react'], ['Build Magic Loader inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-magnetic-button': ui(['framer-motion', 'lucide-react'], ['Build Magnetic Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-magnetic-cursor': ui(['framer-motion', 'lucide-react'], ['Build Magnetic Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-magnetic-field-background': ui(['framer-motion', 'lucide-react'], ['Build Magnetic Field Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-magnifying-zoom': ui(['framer-motion', 'lucide-react'], ['Build Magnifying Zoom inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-marquee-menu': ui(['framer-motion', 'lucide-react'], ['Build Marquee Menu inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-menubar': ui(['framer-motion', 'lucide-react'], ['Build Menubar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-meteor-impact-border': ui(['framer-motion', 'lucide-react'], ['Build Meteor Impact Border inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-meteor-impact-effect': ui(['framer-motion', 'lucide-react'], ['Build Meteor Impact Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-meteors': ui(['framer-motion', 'lucide-react'], ['Build Meteors inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-meteors-flow': ui(['framer-motion', 'lucide-react'], ['Build Meteors Flow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-morph-carousel': ui(['framer-motion', 'lucide-react'], ['Build Morph Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-morphing-navigation': ui(['framer-motion', 'lucide-react'], ['Build Morphing Navigation inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-morphing-switch': ui(['framer-motion', 'lucide-react'], ['Build Morphing Switch inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-nav-effect': ui(['framer-motion', 'lucide-react'], ['Build Nav Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-navigation-menu': ui(['framer-motion', 'lucide-react'], ['Build Navigation Menu inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-nebula-flow': ui(['framer-motion', 'lucide-react'], ['Build Nebula Flow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-neural-link-background': ui(['framer-motion', 'lucide-react'], ['Build Neural Link Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-noise-cloud-background': ui(['framer-motion', 'lucide-react'], ['Build Noise Cloud Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-orbit-card': ui(['framer-motion', 'lucide-react'], ['Build Orbit Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-orbit-trails-background': ui(['framer-motion', 'lucide-react'], ['Build Orbit Trails Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-otp-input': ui(['framer-motion', 'lucide-react'], ['Build OTP Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-pagination': ui(['framer-motion', 'lucide-react'], ['Build Pagination inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-parallax-scroll': ui(['framer-motion', 'lucide-react'], ['Build Parallax Scroll inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-particle-orbit-effect': ui(['framer-motion', 'lucide-react'], ['Build Particle Orbit Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-particles-background': ui(['framer-motion', 'lucide-react'], ['Build Particles Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-particles-cursor': ui(['framer-motion', 'lucide-react'], ['Build Particles Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-password-strength-indicator': ui(['framer-motion', 'lucide-react'], ['Build Password Strength Indicator inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-pixel-wake': ui(['framer-motion', 'lucide-react'], ['Build Pixel Wake inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-planet-system': ui(['framer-motion', 'lucide-react'], ['Build Planet System inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-plasma-globe': ui(['framer-motion', 'lucide-react'], ['Build Plasma Globe inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-popover': ui(['framer-motion', 'lucide-react'], ['Build Popover inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-progress': ui(['framer-motion', 'lucide-react'], ['Build Progress inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-quantum-field': ui(['framer-motion', 'lucide-react'], ['Build Quantum Field inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-radio-group': ui(['framer-motion', 'lucide-react'], ['Build Radio Group inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-range-slider': ui(['framer-motion', 'lucide-react'], ['Build Range Slider inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-rays-background': ui(['framer-motion', 'lucide-react'], ['Build Rays Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-reaction-bar': ui(['framer-motion', 'lucide-react'], ['Build Reaction Bar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-reactive-pixel-field': ui(['framer-motion', 'lucide-react'], ['Build Reactive Pixel Field inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-reel-carousel': ui(['framer-motion', 'lucide-react'], ['Build Reel Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-reflect-background': ui(['framer-motion', 'lucide-react'], ['Build Reflect Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-resizable': ui(['framer-motion', 'lucide-react'], ['Build Resizable inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ripple-button': ui(['framer-motion', 'lucide-react'], ['Build Ripple Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-ripple-loader': ui(['framer-motion', 'lucide-react'], ['Build Ripple Loader inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-rolling-text3d': ui(['framer-motion', 'lucide-react'], ['Build Rolling Text3d inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-satin-flow': ui(['framer-motion', 'lucide-react'], ['Build Satin Flow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-area': ui(['framer-motion', 'lucide-react'], ['Build Scroll Area inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-cards': ui(['framer-motion', 'lucide-react'], ['Build Scroll Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-carousel': ui(['framer-motion', 'lucide-react'], ['Build Scroll Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-list': ui(['framer-motion', 'lucide-react'], ['Build Scroll List inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-para': ui(['framer-motion', 'lucide-react'], ['Build Scroll Para inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-para3d': ui(['framer-motion', 'lucide-react'], ['Build Scroll Para3d inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-reveal': ui(['framer-motion', 'lucide-react'], ['Build Scroll Reveal inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-ring-text': ui(['framer-motion', 'lucide-react'], ['Build Scroll Ring Text inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-rotate-gallery': ui(['framer-motion', 'lucide-react'], ['Build Scroll Rotate Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-snap-carousel-pin': ui(['framer-motion', 'lucide-react'], ['Build Scroll Snap Carousel Pin inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-stack': ui(['framer-motion', 'lucide-react'], ['Build Scroll Stack inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-star-effect': ui(['framer-motion', 'lucide-react'], ['Build Scroll Star Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-timeline': ui(['framer-motion', 'lucide-react'], ['Build Scroll Timeline inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-trigger-carousel': ui(['framer-motion', 'lucide-react'], ['Build Scroll Trigger Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-velocity-container': ui(['framer-motion', 'lucide-react'], ['Build Scroll Velocity Container inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-scroll-video-player': ui(['framer-motion', 'lucide-react'], ['Build Scroll Video Player inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-seasonal-hover-cards': ui(['framer-motion', 'lucide-react'], ['Build Seasonal Hover Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-select': ui(['framer-motion', 'lucide-react'], ['Build Select inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-send-button': ui(['framer-motion', 'lucide-react'], ['Build Send Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-separator': ui(['framer-motion', 'lucide-react'], ['Build Separator inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-shader-background': ui(['framer-motion', 'lucide-react'], ['Build Shader Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-shader-card': ui(['framer-motion', 'lucide-react'], ['Build Shader Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-shader-card-2': ui(['framer-motion', 'lucide-react'], ['Build Shader Card 2 inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sharingan-anime-eye': ui(['framer-motion', 'lucide-react'], ['Build Sharingan Anime Eye inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sheet': ui(['framer-motion', 'lucide-react'], ['Build Sheet inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-shimmer-accordion': ui(['framer-motion', 'lucide-react'], ['Build Shimmer Accordion inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-shine-button': ui(['framer-motion', 'lucide-react'], ['Build Shine Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-shiny-text': ui(['framer-motion', 'lucide-react'], ['Build Shiny Text inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sidebar': ui(['framer-motion', 'lucide-react'], ['Build Sidebar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-signal-convergence': ui(['framer-motion', 'lucide-react'], ['Build Signal Convergence inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-skeleton': ui(['framer-motion', 'lucide-react'], ['Build Skeleton inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-slice-cursor': ui(['framer-motion', 'lucide-react'], ['Build Slice Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-slide-to-confirm': ui(['framer-motion', 'lucide-react'], ['Build Slide To Confirm inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-slider': ui(['framer-motion', 'lucide-react'], ['Build Slider inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sliding-cards': ui(['framer-motion', 'lucide-react'], ['Build Sliding Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sliding-logo-marquee': ui(['framer-motion', 'lucide-react'], ['Build Sliding Logo Marquee inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-smart-radio-group': ui(['framer-motion', 'lucide-react'], ['Build Smart Radio Group inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-smoke-fire-background': ui(['framer-motion', 'lucide-react'], ['Build Smoke Fire Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-smokey-background': ui(['framer-motion', 'lucide-react'], ['Build Smokey Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-smokey-cursor': ui(['framer-motion', 'lucide-react'], ['Build Smokey Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-smokey-cursor-hero': ui(['framer-motion', 'lucide-react'], ['Build Smokey Cursor Hero inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-smooth-cursor': ui(['framer-motion', 'lucide-react'], ['Build Smooth Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sparkle-cursor': ui(['framer-motion', 'lucide-react'], ['Build Sparkle Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sparkle-navbar': ui(['framer-motion', 'lucide-react'], ['Build Sparkle Navbar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sparkle-particles': ui(['framer-motion', 'lucide-react'], ['Build Sparkle Particles inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-spatial-gallery': ui(['framer-motion', 'lucide-react'], ['Build Spatial Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-spectrum-loader': ui(['framer-motion', 'lucide-react'], ['Build Spectrum Loader inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-split-image-grid': ui(['framer-motion', 'lucide-react'], ['Build Split Image Grid inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stack-list': ui(['framer-motion', 'lucide-react'], ['Build Stack List inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stacking-cards': ui(['framer-motion', 'lucide-react'], ['Build Stacking Cards inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stadium-light-beams': ui(['framer-motion', 'lucide-react'], ['Build Stadium Light Beams inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-star-glow-background': ui(['framer-motion', 'lucide-react'], ['Build Star Glow Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stardust-button': ui(['framer-motion', 'lucide-react'], ['Build Stardust Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stellar-vortex-background': ui(['framer-motion', 'lucide-react'], ['Build Stellar Vortex Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stepper': ui(['framer-motion', 'lucide-react'], ['Build Stepper inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-sticky-scroll-layout': ui(['framer-motion', 'lucide-react'], ['Build Sticky Scroll Layout inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stripes-background': ui(['framer-motion', 'lucide-react'], ['Build Stripes Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-stylish-carousel': ui(['framer-motion', 'lucide-react'], ['Build Stylish Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-switch': ui(['framer-motion', 'lucide-react'], ['Build Switch inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-table': ui(['framer-motion', 'lucide-react'], ['Build Table inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-tabs': ui(['framer-motion', 'lucide-react'], ['Build Tabs inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-tag-input': ui(['framer-motion', 'lucide-react'], ['Build Tag Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-team-carousel': ui(['framer-motion', 'lucide-react'], ['Build Team Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-tech-stack-convergence': ui(['framer-motion', 'lucide-react'], ['Build Tech Stack Convergence inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-terminal-card': ui(['framer-motion', 'lucide-react'], ['Build Terminal Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-text-generate-effect': ui(['framer-motion', 'lucide-react'], ['Build Text Generate Effect inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-text-morph': ui(['framer-motion', 'lucide-react'], ['Build Text Morph inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-text-particle-animation': ui(['framer-motion', 'lucide-react'], ['Build Text Particle Animation inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-text-reveal-card': ui(['framer-motion', 'lucide-react'], ['Build Text Reveal Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-text-scroll-marquee': ui(['framer-motion', 'lucide-react'], ['Build Text Scroll Marquee inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-text-trail-cursor': ui(['framer-motion', 'lucide-react'], ['Build Text Trail Cursor inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-textarea': ui(['framer-motion', 'lucide-react'], ['Build Textarea inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-three-d-image-carousel': ui(['framer-motion', 'lucide-react'], ['Build Three D Image Carousel inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-timeline-layout': ui(['framer-motion', 'lucide-react'], ['Build Timeline Layout inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-tinted-frame-card': ui(['framer-motion', 'lucide-react'], ['Build Tinted Frame Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-toast': ui(['framer-motion', 'lucide-react'], ['Build Toast inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-toaster': ui(['framer-motion', 'lucide-react'], ['Build Toaster inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-toggle': ui(['framer-motion', 'lucide-react'], ['Build Toggle inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-toggle-group': ui(['framer-motion', 'lucide-react'], ['Build Toggle Group inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-toggle-theme': ui(['framer-motion', 'lucide-react'], ['Build Toggle Theme inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-tooltip': ui(['framer-motion', 'lucide-react'], ['Build Tooltip inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-top-loader': ui(['framer-motion', 'lucide-react'], ['Build Top Loader inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-top-snow-background': ui(['framer-motion', 'lucide-react'], ['Build Top Snow Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-top-sticky-bar': ui(['framer-motion', 'lucide-react'], ['Build Top Sticky Bar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-trial-button': ui(['framer-motion', 'lucide-react'], ['Build Trial Button inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-trusted-users': ui(['framer-motion', 'lucide-react'], ['Build Trusted Users inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-tubelight-navbar': ui(['framer-motion', 'lucide-react'], ['Build Tubelight Navbar inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-typewriter-input': ui(['framer-motion', 'lucide-react'], ['Build Typewriter Input inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-typing-text': ui(['framer-motion', 'lucide-react'], ['Build Typing Text inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-users-circle': ui(['framer-motion', 'lucide-react'], ['Build Users Circle inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-vector-flow': ui(['framer-motion', 'lucide-react'], ['Build Vector Flow inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-video-modal': ui(['framer-motion', 'lucide-react'], ['Build Video Modal inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-video-text': ui(['framer-motion', 'lucide-react'], ['Build Video Text inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-volt-rating': ui(['framer-motion', 'lucide-react'], ['Build Volt Rating inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wave-background': ui(['framer-motion', 'lucide-react'], ['Build Wave Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wave-marquee': ui(['framer-motion', 'lucide-react'], ['Build Wave Marquee inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wavy-ripple-background': ui(['framer-motion', 'lucide-react'], ['Build Wavy Ripple Background inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wheel-gallery': ui(['framer-motion', 'lucide-react'], ['Build Wheel Gallery inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wind-fire': ui(['framer-motion', 'lucide-react'], ['Build Wind Fire inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wisp-logo-morph': ui(['framer-motion', 'lucide-react'], ['Build Wisp Logo Morph inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wisp-mascot': ui(['framer-motion', 'lucide-react'], ['Build Wisp Mascot inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-wobble-card': ui(['framer-motion', 'lucide-react'], ['Build Wobble Card inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-woofy-hover-image': ui(['framer-motion', 'lucide-react'], ['Build Woofy Hover Image inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),
  'lw-world-map': ui(['framer-motion', 'lucide-react'], ['Build World Map inside a rounded container using Flawik monochrome surface, border, and text tokens with the single blue accent (--component-accent) reserved for active states and focus rings.', 'Keep animations on transform and opacity only and respect prefers-reduced-motion.'], 'Verify contrast in both light and dark modes and keep keyboard focus rings visible.'),

  'proximity-pressure-text': ui([], [
    "Measure each character span with getBoundingClientRect inside a rAF loop, compute smoothstep proximity against radius, and apply translate3d, scale, fontWeight, and accent color directly to refs.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'true-focus-headline': ui(["framer-motion"], [
    "Render each word as a button, measure the active word relative to the wrapper with useLayoutEffect, and animate a four-corner-bracket overlay using Framer Motion springs.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'curved-marquee-text': ui([], [
    "Attach a repeating string to an SVG textPath, advance startOffset in requestAnimationFrame with velocity damping, and update velocity directly on pointer drag.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'letter-glitch-matrix': ui([], [
    "Maintain a cols-by-rows grid of character cells on a DPR-scaled canvas, randomly mutate a small fraction per interval, and tint cells within cursor radius.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'fuzzy-scan-text': ui([], [
    "Render text to an offscreen canvas once per theme change, then copy 2px horizontal bands with random x displacement each frame.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'decrypted-reveal-line': ui(["lucide-react"], [
    "Increment a step cursor on an interval, comparing each character distance from the sweep origin against step to reveal true letters while shuffling the rest.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'depth-scroll-text': ui(["framer-motion"], [
    "Bind Framer Motion useScroll to the scrollable container ref and map staggered scroll ranges to per-character y, scaleX, scaleY, and opacity transforms.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'ascii-field-heading': ui([], [
    "Draw bold text on a 64x18 offscreen canvas, convert pixel luminance plus a subtle sine wave into characters from a density ramp, and tilt the pre element on pointermove.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'click-spark-stage': ui(["lucide-react"], [
    "Overlay a pointer-events-none DPR canvas above children, push click coordinates into a spark array, and draw decelerating radial strokes until expired.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'electric-border-button': ui(["lucide-react"], [
    "Layer a crisp SVG rounded rect filtered with animated feTurbulence and feDisplacementMap around a solid monochrome button.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'star-orbit-button': ui(["lucide-react"], [
    "Place an oversized spinning conic-gradient span behind an inner rounded pill with a hairline ring, respecting motion-reduce.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'stateful-action-button': ui(["framer-motion","lucide-react"], [
    "Use motion.button with layout prop and AnimatePresence mode=\"wait\" to swap icon and label cleanly between states.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'split-action-button': ui(["framer-motion","lucide-react"], [
    "Join two adjacent buttons inside a rounded container, manage open state with click-outside and Escape handlers, and render role=\"menuitemradio\" options.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'shortcut-recorder-pill': ui(["lucide-react"], [
    "Attach a capturing keydown listener while recording, normalize modifier keys, block reserved browser shortcuts, and emit the combo array.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'biometric-hold-unlock': ui(["lucide-react"], [
    "Track hold duration with performance.now in requestAnimationFrame, mapping completion to SVG circle strokeDashoffset.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'gooey-mode-switch': ui(["framer-motion","lucide-react"], [
    "Filter two spring-animated pill spans behind an SVG feGaussianBlur and feColorMatrix threshold alpha ramp.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'flowing-hover-menu': ui(["framer-motion"], [
    "Compare pointer Y against row midpoint on mouseEnter, setting the hidden overlay offscreen offset to -100% or +100% before animating to 0%.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'bubble-cluster-menu': ui(["framer-motion","lucide-react"], [
    "Animate pill buttons inside AnimatePresence with per-index spring delays and slight resting rotations that straighten on hover.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'staggered-drawer-nav': ui(["framer-motion","lucide-react"], [
    "Slide a leading accent backdrop panel slightly ahead of the surface drawer panel, then stagger link items in x and opacity.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'card-deck-navbar': ui(["framer-motion","lucide-react"], [
    "Wrap a 3-column card grid below the header bar inside AnimatePresence with vertical translate and opacity transitions.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'direction-aware-tabs': ui(["framer-motion"], [
    "Store [activeIndex, direction] state and feed direction into Framer Motion custom enter/exit horizontal offsets.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'smart-search-bar': ui(["lucide-react"], [
    "Memoize filtered items by category and query, highlight matched substring spans, and manage active index through keydown handlers.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'breadcrumb-collapse': ui(["lucide-react"], [
    "Keep the root and last two segments visible while slicing middle segments into a dismissible popover dropdown.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'radial-action-menu': ui(["framer-motion","lucide-react"], [
    "Compute polar coordinates along PI to 2*PI for each item index and animate x, y, scale, and opacity from the origin button.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'tilted-depth-card': ui(["framer-motion","lucide-react"], [
    "Feed normalized pointer offsets into Framer Motion springs mapped to rotateX, rotateY, and radial gloss position with translateZ on inner content.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'direction-hover-card': ui(["framer-motion"], [
    "Calculate pointer entry angle with Math.atan2 relative to the card aspect ratio, map to one of four edges, and animate overlay translate accordingly.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'reflective-sheen-card': ui(["lucide-react"], [
    "Compose a radial highlight gradient and angled linear sheen whose coordinates track percentage pointer position.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'comet-trail-card': ui(["framer-motion","lucide-react"], [
    "Wrap an opaque inner card inside a 1.5px padded outer motion container whose radial-gradient background tracks pointer percentage.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'interactive-folder': ui(["framer-motion"], [
    "Rotate the front folder cover on X from bottom origin while animating three sibling sheet cards to fanned x/y/rotate targets.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'pixel-curtain-card': ui(["framer-motion"], [
    "Overlay an absolute CSS grid of cells animated with deterministic pseudo-random delays, then fade the revealed text layer in after the wipe.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'expandable-gallery-card': ui(["framer-motion","lucide-react"], [
    "Share matching layoutId keys between list button and dialog surface inside AnimatePresence.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'interactive-lens-card': ui([], [
    "Render a duplicate content layer inside a circular clipped div scaled by zoom and translated negatively by pointer position.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'circular-deck-carousel': ui(["framer-motion","lucide-react"], [
    "Wrap slide offsets modularly around activeIndex, mapping offset magnitude to arc x, y, rotate, scale, and zIndex.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'magnetic-lines-field': ui([], [
    "Measure each needle center on pointermove, compute Math.atan2 angle to the cursor, and apply CSS rotate plus distance-based accent color.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'ripple-grid-canvas': ui([], [
    "Store click timestamps in a ref array, computing ring distance for each dot on every frame to boost radius and swap color to accent blue.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'interactive-boxes-grid': ui([], [
    "Apply skewX/skewY transforms to a responsive grid of buttons and store per-tile color state on pointerenter.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'lamp-spotlight-stage': ui(["framer-motion"], [
    "Combine a scaling horizontal accent hairline with a blurred conic-gradient cone animating opacity and horizontal scale.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'moving-dot-field': ui([], [
    "Integrate home-position spring attraction, cursor repulsion, and damping per dot inside requestAnimationFrame.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'snap-bottom-sheet': ui(["framer-motion"], [
    "Project vertical offset plus velocity on dragEnd and snap to the nearest predefined detent Y coordinate with a spring.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'swipe-action-row': ui(["framer-motion","lucide-react"], [
    "Place action buttons behind a draggable motion surface constrained between -124px and 0, snapping open past threshold.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'pull-to-refresh-list': ui(["framer-motion","lucide-react"], [
    "Bind vertical drag offset to icon rotation and trigger a timed refreshing state when released past threshold.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'diff-patch-viewer': ui(["lucide-react"], [
    "Render a four-column monospace grid for old number, new number, marker, and code using monochrome plus subtle blue additions.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'resizable-split-pane': ui([], [
    "Use pointer capture on a role=\"separator\" handle, computing percentage width clamped between 25% and 75%.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'notification-inbox': ui(["lucide-react"], [
    "Track unread booleans in state, derive the filtered slice and count badge, and render an empty state when zero unread items remain.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'changelog-timeline': ui(["lucide-react"], [
    "Render a left-bordered timeline stack where each entry toggles disclosure state and highlights its marker dot in blue.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'inline-editable-title': ui(["lucide-react"], [
    "Swap between button text and auto-focused input with commit/cancel handlers and a timed saved confirmation label.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'tree-select-view': ui(["lucide-react"], [
    "Derive parent checked and mixed states from child membership inside a flat selected-ID array.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'presence-avatar-stack': ui([], [
    "Use negative horizontal space with elevated zIndex on hover and a toggleable popover card listing all members.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'voice-recorder-pill': ui(["lucide-react"], [
    "Drive 14 scaled vertical bars from a sine oscillator interval while incrementing a mm:ss tabular timer.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'sparkline-metric-tile': ui(["lucide-react"], [
    "Normalize series points into SVG path coordinates, compute nearest index from pointer X ratio, and sync the readout value and marker circle.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),

  'agent-memory-chip-bar': ui(["framer-motion","lucide-react"], [
    "Render removable pill buttons inside AnimatePresence with an inline form input to append new memory rules.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'reasoning-trace-step': ui(["framer-motion","lucide-react"], [
    "Track expanded state and active step ID, displaying tabular duration readouts beside hairline step rows.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'branch-thread-switch': ui(["framer-motion","lucide-react"], [
    "Store branch index modularly and swap response text inside AnimatePresence mode=\"wait\".",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'streaming-json-panel': ui(["lucide-react"], [
    "Reveal formatted lines on a timed effect counter inside a numbered monospace pre block.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'curved-pill-input': ui(["lucide-react"], [
    "Wrap an input and circular submit button inside a rounded-[28px] form with dynamic focus box-shadow.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'natural-language-filter': ui(["lucide-react"], [
    "Split the query on whitespace and match all terms against both item names and assigned token arrays.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'token-chip-input': ui(["lucide-react"], [
    "Keep tags in a deduplicated state array rendered inline inside a flex-wrap container ahead of the input.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'secret-strength-meter': ui(["lucide-react"], [
    "Evaluate four memoized regex checks, summing score to drive bar colors and the accessible status label.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'specular-metal-button': ui(["lucide-react"], [
    "Track pointer percentage on pointermove to position a radial white highlight over a dark pill with inner ring border.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'chrome-pill-cta': ui(["lucide-react"], [
    "Place a circular accent-fill icon span inside a rounded-full bordered button with group-hover translate.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'slide-confirm-rail': ui(["framer-motion","lucide-react"], [
    "Constrain a draggable Framer Motion button horizontally inside a pill rail, snapping to confirmed state past 165px.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'dual-confirm-button': ui(["framer-motion","lucide-react"], [
    "Swap idle, confirm, and done views smoothly inside AnimatePresence mode=\"wait\" within a fixed-height pill.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'lanyard-badge-card': ui(["framer-motion","lucide-react"], [
    "Suspend a draggable motion card below a centered strap bar using elastic constraints and low-damping spring return.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'accordion-strip-gallery': ui(["framer-motion"], [
    "Animate flexGrow between 4 for the active panel and 1 for resting strips with Framer Motion springs.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'depth-focus-carousel': ui(["framer-motion","lucide-react"], [
    "Compute wrapped modular index offsets and drive x, scale, opacity, zIndex, and blur filter per card.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'drift-wall-mosaic': ui(["framer-motion"], [
    "Duplicate each tile row and translate horizontally in opposite directions with linear infinite repeat, pausing on hover.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'magic-bento-spotlight': ui(["lucide-react"], [
    "Track container-relative pointer coordinates once at the grid parent and pass them to each tile radial gradient overlay.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'feature-compare-matrix': ui(["lucide-react"], [
    "Align header and rows on an identical CSS grid template, toggling a low-alpha accent fill on the featured column.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'pricing-tier-slider': ui([], [
    "Bind an accessible range input (0–3) and clickable stop buttons to a single tier index state.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'editorial-faq-accordion': ui(["framer-motion","lucide-react"], [
    "Store a single open index, rotate the Plus icon 45 degrees when open, and reveal answer copy inside AnimatePresence.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'line-indicator-sidebar': ui(["framer-motion"], [
    "Anchor a 2px vertical accent bar with layoutId inside the active button over a neutral left border rail.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'infinite-orbit-menu': ui(["framer-motion"], [
    "Position buttons on polar coordinates inside a rotating parent, applying the negated rotation angle to each button.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'collapsible-rail-nav': ui(["lucide-react"], [
    "Transition aside flex-basis between 176px and 56px while conditionally rendering text labels and native title tooltips.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'context-dock-strip': ui(["lucide-react"], [
    "Group a tabular selection counter pill, hairline divider, and action buttons inside a dark rounded-full floating bar.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'faceted-filter-bar': ui(["lucide-react"], [
    "Render popover checklists beneath each facet key button, computing active counts from one selected-values array.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'kpi-delta-card': ui(["lucide-react"], [
    "Map each time window key to value, delta, direction, and caption rendered with tabular-nums.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'sparkline-bar-hybrid': ui([], [
    "Render seven flex-column buttons sized by percentage height, updating the active index on hover, focus, or click.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'pivot-segment-bar': ui(["framer-motion"], [
    "Share a scoped layoutId across tab buttons inside a sunken neutral container.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'mcp-tool-card': ui(["lucide-react"], [
    "Pair a monospace header button and rotating chevron with a bordered JSON pre block.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'interactive-schema-tree': ui(["lucide-react"], [
    "Render top-level fields on a divided stack with nested child rows indented beside a hairline border.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'prompt-diff-compare': ui([], [
    "Switch CSS grid columns between two-column compare and single-column final view.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'terminal-stream-panel': ui(["lucide-react"], [
    "Increment a visible line counter on a timed effect inside a dark neutral card with monospace output.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'editorial-quote-rail': ui(["framer-motion","lucide-react"], [
    "Crossfade blockquote items inside AnimatePresence mode=\"wait\" paired with accessible dot and arrow controls.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'activity-pulse-feed': ui(["framer-motion","lucide-react"], [
    "Prepend timestamped items into a capped array rendered with Framer Motion layout animations.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'release-notes-card': ui(["lucide-react"], [
    "Compose a hairline card with version pill, concise heading/body, tabular count footer, and toggle button.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'stat-ticker-strip': ui([], [
    "Use responsive grid columns with divide-y/divide-x neutral borders and tabular-nums values.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'fluid-counter-vessel': ui(["framer-motion","lucide-react"], [
    "Pass direction (+1/-1) into AnimatePresence popLayout vertical entry/exit offsets on the keyed numeral.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'empty-state-guide': ui(["lucide-react"], [
    "Center an icon badge, concise headline, short helper copy, and single primary button inside a dashed container.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'undo-toast-stack': ui(["framer-motion","lucide-react"], [
    "Render up to three toast objects inside AnimatePresence with layout spring reflow and accessible aria-live region.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'pulse-progress-ring': ui(["framer-motion"], [
    "Animate SVG circle strokeDashoffset with a spring tied directly to percentage state.",
    'Source every surface, hairline, and label from semantic neutral tokens and reserve var(--component-accent, #007aff) for one focal highlight.',
  ], 'Respect prefers-reduced-motion and keep keyboard focus rings instant with :focus-visible.'),
  'ac-3d-pin': ui(["framer-motion","lucide-react"], [
    "Wrap the anchor in a 1000px perspective container and apply rotateX(36deg) scale(0.92) on hover.",
    "Mount an aria-hidden tether overlay above the card that animates opacity and translateY.",
    "Draw the vertical stem with a linear gradient from --component-accent to transparent and pulse an anchor ring when motion is enabled.",
  ], "Hovering and keyboard-focusing both raise the pin without shifting surrounding layout."),
  'ac-gemini-effect': ui(["framer-motion"], [
    "Define five cubic Bezier paths in a 640x220 viewBox converging at (320, 110).",
    "Render base neutral tracks with --border-strong, then overlay animated motion.path strokes driven by pathLength.",
    "Highlight the center ribbon and central convergence node using --component-accent.",
  ], "Scrubbing from 0 to 1 draws all five paths smoothly into the center node."),
  'ac-macbook-scroll': ui(["lucide-react"], [
    "Wrap the laptop assembly in a 1200px perspective container with origin-bottom on the lid.",
    "Map progress [0..1] to rotateX(-78deg..0deg) on the screen lid.",
    "Pair the lid with a monochrome base bar using --elevated and --border-strong tokens.",
  ], "Lid hinges cleanly from the bottom edge without clipping the screen preview."),
  'ac-background-beams': ui(["framer-motion"], [
    "Place a full-bleed aria-hidden SVG behind the content slot with 5 quadratic Bezier tracks.",
    "Animate strokeDashoffset on overlaid motion.path elements, using --component-accent on the center beam.",
    "Skip dash animation entirely when useReducedMotion returns true.",
  ], "Beams drift continuously without triggering layout or exceeding the monochrome + single-blue palette."),
  'ac-beams-collision': ui(["framer-motion"], [
    "Animate vertical 1px gradient streaks along translateY from -90px to 240px.",
    "Schedule impact spark state entries matching each beam's cycle duration and clean up timers on unmount.",
    "Scale and fade radial spark rings along the bottom border bar using transform and opacity only.",
  ], "Sparks fire at the bottom rail and clean up cleanly on unmount with zero timer leaks."),
  'ac-background-boxes': ui(["framer-motion"], [
    "Render a 10x14 CSS grid transformed with skewX(-48deg) skewY(14deg) scale(1.25).",
    "Track the active tile index on pointer enter/leave and animate backgroundColor back to transparent.",
    "Alternate active fills between --component-accent and --border-strong.",
  ], "Hovered tiles light up crisply and fade out smoothly when the pointer moves away."),
  'ac-background-gradient': ui(["framer-motion"], [
    "Layer a blurred radial-gradient backdrop behind a 2px gradient border wrapper.",
    "Animate opacity and subtle scale on the halo layer while keeping the inner card crisp on --surface.",
    "Disable animation automatically when useReducedMotion is active.",
  ], "Halo breathes smoothly using only opacity and transform."),
  'ac-wavy-background': ui(["framer-motion"], [
    "Size a DPR-aware 2D canvas to its container and read --component-accent and --text-primary from computed styles.",
    "Draw three overlapping sine/cosine ribbons with rounded caps and CSS blur.",
    "Stop the requestAnimationFrame loop after the initial frame when reduced motion is preferred.",
  ], "Canvas resizes crisply and switches speed without visual flicker."),
  'ac-card-hover-effect': ui(["framer-motion"], [
    "Render a responsive 1/2/3-column grid of anchor cards with a unique useId-scoped layoutId.",
    "Conditionally mount a motion.span pill inside AnimatePresence on the active card index.",
    "Use spring physics for layout glide and instant focus-visible outlines for keyboard users.",
  ], "Moving between cards glides a single shared pill with zero layout shift."),
  'ac-glowing-stars': ui(["framer-motion"], [
    "Render a 12-column grid of 60 dot spans inside a sunken container.",
    "Advance a modulo wave tick on an interval when reduced motion is off.",
    "Compute Manhattan distance <= 1 from the hovered dot to highlight neighbors in --component-accent.",
  ], "Hovering lights up a 5-dot cross in blue while the background wave continues calmly."),
  'ac-infinite-moving': ui(["framer-motion"], [
    "Duplicate the items array into a w-max flex track masked with a horizontal alpha gradient.",
    "Animate translateX between 0% and -50% (or reversed) with linear infinite easing.",
    "Pause animation when hovered or when useReducedMotion is enabled.",
  ], "Loop resets seamlessly at 50% width with no visible jump."),
  'ac-hero-highlight': ui(["framer-motion"], [
    "Render a radial-gradient dot grid background on --surface using --border-strong.",
    "Place an aria-hidden motion.span behind AcHighlight text with origin-left.",
    "Animate scaleX from 0 to 1 instead of width so no layout reflow occurs.",
  ], "Highlight sweeps cleanly from left to right and starts fully revealed under reduced motion."),
  'ac-floating-dock': ui(["framer-motion","lucide-react"], [
    "Track pointer clientX in a Framer Motion useMotionValue on the desktop nav.",
    "Use useTransform + useSpring per icon to map horizontal distance [-130..130] to scale [1..1.45..1].",
    "Provide a compact toggleable mobile drawer below the sm breakpoint.",
  ], "Icons scale smoothly via GPU transform without shifting sibling icon positions."),
  'ac-floating-navbar': ui(["framer-motion"], [
    "Listen to passive scroll events on scrollContainerRef.current or window and compare against lastYRef.",
    "Show the pill near the top (<16px) or on upward deltas (<-6px), and hide on downward deltas (>6px).",
    "Render inside AnimatePresence with opacity and translateY transitions.",
  ], "Scrolling down hides the pill cleanly and scrolling up brings it back immediately."),
  'ac-navbar-menu': ui(["framer-motion"], [
    "Maintain activeId state triggered by hover, focus, or click on each top button.",
    "Render a shared AnimatePresence popover card with spring entrance/exit.",
    "Use a useId-scoped layoutId on the inner link grid to crossfade cleanly between categories.",
  ], "Switching between top links transitions the popover smoothly with full keyboard support."),
  'ac-moving-border': ui(["framer-motion"], [
    "Overlay an SVG rounded rect matching the pill silhouette behind the inner button surface.",
    "Sample coordinates along the rect with getTotalLength() and getPointAtLength() in requestAnimationFrame.",
    "Render a 4.5px --component-accent circle at the sampled point when reduced motion is off.",
  ], "Dot orbits the pill border smoothly without jitter or layout shift."),
  'ac-vanish-input': ui(["framer-motion","lucide-react"], [
    "Cycle placeholders with AnimatePresence when the input is empty.",
    "On submit, draw the input text onto an overlaid 2D canvas using the input's computed font and color.",
    "Sample opaque pixels into particles and animate them outward with fading alpha before clearing.",
  ], "Submitting text scatters pixels smoothly and clears immediately when reduced motion is active."),
  'ac-tracing-beam': ui(["framer-motion"], [
    "Render a narrow vertical rail beside the content column topped with an accented anchor dot.",
    "Compute normalized scroll progress [0..1] on scroll and resize events.",
    "Animate scaleY with origin-top on the inner gradient fill bar.",
  ], "Scrolling updates the beam smoothly via transform: scaleY."),
  'ac-cloud-shader': ui(["framer-motion"], [
    "Compile a WebGL2 full-screen quad program running a 4-octave fBm noise shader in pure greyscale.",
    "Read data-theme='dark' or .dark class to invert the cloud luminance range automatically.",
    "Fall back to soft radial gradients on a 2D canvas if WebGL2 is unavailable.",
  ], "Shader adapts to light and dark themes and pauses cleanly under reduced motion."),
  'ac-ribbon-shader': ui(["framer-motion"], [
    "Compile a WebGL2 fragment shader blending sine/cosine silk ribbons in pure greyscale with a single #007aff crest.",
    "Adapt background luminance to light and dark themes via the u_dark uniform.",
    "Provide a lightweight 2D canvas sine-wave fallback when WebGL2 is unavailable.",
  ], "Renders crisp monochrome ribbons with a single blue crest and zero off-palette hues."),
  'fancy-animated-gradient-with-svg': ui(["framer-motion"], [
    "Measure container dimensions on resize to scale SVG circles proportionally.",
    "Animate each circle along seeded multi-point x/y/scale keyframes with Framer Motion.",
    "Apply a single backdrop blur wrapper and disable motion when reduced motion is preferred.",
  ], "Circles drift smoothly inside the clipped container without overflow or layout shifts."),
  'fancy-pixel-trail': ui(["framer-motion"], [
    "Compute grid rows and columns from container dimensions divided by pixelSize.",
    "Map pointer coordinates to cell IDs and trigger per-cell Framer Motion opacity controls.",
    "Avoid re-rendering the entire grid on pointer move by invoking cell animation callbacks directly.",
  ], "Cells flash immediately under the pointer and fade out cleanly."),
  'fancy-circling-elements': ui(["framer-motion"], [
    "Distribute children evenly across 360 degrees by index.",
    "Advance each item angle in useAnimationFrame and derive x/y transforms via cosine and sine.",
    "Halt updates on hover when pauseOnHover is enabled or when reduced motion is active.",
  ], "Items orbit smoothly around the center without jitter."),
  'fancy-css-box': ui(["framer-motion"], [
    "Position six faces in 3D space using rotateX/rotateY and translateZ.",
    "Drive container rotation with spring-smoothed motion values updated by pointer deltas.",
    "Expose showFront/showBack/showLeft/showRight/showTop/showBottom via ref.",
  ], "Dragging rotates smoothly in 3D and face buttons orient the exact face."),
  'fancy-drag-elements': ui(["framer-motion"], [
    "Wrap each child in a Framer Motion draggable container constrained to the parent ref.",
    "Maintain an index order array and move the active item to the end on drag start.",
    "Disable momentum when reduced motion is preferred.",
  ], "Cards drag smoothly inside the frame and stack in interaction order."),
  'fancy-element-along-svg-path': ui(["framer-motion"], [
    "Render an SVG guide path and provide path/direction/scroll progress via context.",
    "Bind offsetPath and animate offsetDistance from 0% to 100% on child items.",
    "Respect reduced motion by pinning items to their startOffset.",
  ], "Element follows the exact SVG curve continuously."),
  'fancy-float': ui(["framer-motion"], [
    "Accumulate phase in useAnimationFrame and compute multi-frequency sine waves for x, y, z, and rotations.",
    "Write directly to Framer Motion values for zero-re-render 60fps updates.",
    "Freeze motion when prefers-reduced-motion is enabled.",
  ], "Children drift gently in 3D space without layout shifts."),
  'fancy-marquee-along-svg-path': ui(["framer-motion"], [
    "Drive a shared baseOffset motion value in useAnimationFrame with hover spring damping and drag inertia.",
    "Extract a child item component that wraps offsetDistance between 0% and 100%.",
    "Optionally derive rolling z-index from each item's current path progress.",
  ], "Items wrap seamlessly along the SVG curve and respond to hover and drag."),
  'fancy-media-between-text': ui(["framer-motion"], [
    "Wrap the media slot in a CSS grid container animating gridTemplateColumns between 0fr and 1fr.",
    "Support hover, intersection-observer inView, and imperative ref triggers.",
    "Avoid animating width directly to keep layout transitions smooth.",
  ], "Text parts part smoothly to reveal the embedded media."),
  'fancy-screensaver': ui(["framer-motion"], [
    "Measure container and child bounds on mount and resize.",
    "Advance x and y motion values in useAnimationFrame and reflect the angle on wall contact.",
    "Pause movement when prefers-reduced-motion is enabled.",
  ], "Element bounces cleanly off all four container walls."),
  'fancy-simple-carousel': ui(["framer-motion"], [
    "Duplicate children across repeat tracks and wrap translation between 0% and -100%.",
    "Accumulate frame delta, scroll velocity, and decaying pointer drag velocity.",
    "Apply transform-only x/y motion values.",
  ], "Cards loop seamlessly with zero seam jump and respond to drag."),
  'fancy-simple-marquee': ui(["framer-motion"], [
    "Wrap baseX/baseY motion values modulo -100% across repeated flex tracks.",
    "Blend hover slowdown spring with pointer drag velocity decay.",
    "Stop automatic motion when reduced motion is preferred.",
  ], "Ticker glides continuously without gaps."),
  'fancy-box-carousel': ui(["framer-motion","lucide-react"], [
    "Render four cube faces in 3D space and recycle the back face index after each 90-degree turn.",
    "Snap drag gestures to the nearest 90-degree increment using spring animation.",
    "Expose next, prev, and getCurrentItemIndex via forwardRef.",
  ], "Cube rotates smoothly in 90-degree steps and cycles through all items."),
  'fancy-gooey-svg-filter': ui(["framer-motion"], [
    "Render a hidden SVG with feGaussianBlur, alpha-threshold feColorMatrix, and feComposite.",
    "Apply filter: url(#id) to a parent wrapper containing moving shapes.",
  ], "Approaching shapes form a smooth liquid bridge as they overlap."),
  'fancy-pixelate-svg-filter': ui([], [
    "Combine feConvolveMatrix, feFlood, feTile, feComposite, and feMorphology dilate inside an SVG filter.",
    "Apply the filter id via inline style on any image or container.",
  ], "Image crisply pixelates at the chosen block size."),
  'fancy-image-trail': ui(["framer-motion"], [
    "Pool repeated FancyImageTrailItem elements inside the container.",
    "Track pointer distance from the last spawn and animate the next pooled element with useAnimate.",
    "Update z-index ring buffer on each spawn.",
  ], "Images appear smoothly along the pointer path and fade out."),
  'fancy-parallax-floating': ui(["framer-motion"], [
    "Track pointer offset relative to container center in a ref.",
    "Register child FancyParallaxFloatingElement nodes with depth values via context.",
    "Interpolate translate3d transforms in useAnimationFrame without React re-renders.",
  ], "Layers with higher depth shift further than background layers."),
  'fancy-cursor-attractor-and-gravity': ui(["framer-motion"], [
    "Register DOM elements with positions, velocities, and bounds in a physics map.",
    "Run a requestAnimationFrame loop applying central attraction, cursor repulsion, wall bounce, and pairwise separation.",
    "Support pointer dragging with throw velocity and ref-based reset.",
  ], "Pills cluster near center, scatter away from the cursor, and bounce off walls."),
  'fancy-elastic-line': ui(["framer-motion"], [
    "Draw a quadratic Bezier path whose control point tracks the pointer when within grabThreshold.",
    "Release and animate the control point back to center with a spring transition.",
    "Update the SVG d attribute in useAnimationFrame.",
  ], "String bends smoothly with the cursor and twangs back on release."),
  'fancy-gravity': ui(["framer-motion"], [
    "Integrate velocity and position per registered body in requestAnimationFrame.",
    "Resolve container wall bounces with restitution and pairwise AABB overlap separation.",
    "Allow pointer grab and throw with velocity inheritance.",
  ], "Bodies drop, settle at the bottom without overlapping, and can be thrown."),
  'fancy-basic-number-ticker': ui(["framer-motion"], [
    "Animate a Framer Motion value from start to target.",
    "Derive a rounded integer motion value with useTransform and render inside tabular-nums span.",
    "Expose startAnimation via forwardRef.",
  ], "Counter increments smoothly without horizontal digit jitter."),
  'fancy-breathing-text': ui(["framer-motion"], [
    "Split text into character spans with screen-reader fallback.",
    "Animate fontVariationSettings with repeat: Infinity and repeatType: mirror.",
    "Compute per-character delay from staggerFrom.",
  ], "Letters pulse smoothly in a wave without layout jumps."),
  'fancy-letter-3d-swap': ui(["framer-motion"], [
    "Wrap each grapheme in a preserve-3d box with front and perpendicular second faces.",
    "Animate all boxes 90 degrees on hover with staggered delays via useAnimate.",
    "Reset rotation cleanly after completion.",
  ], "Characters flip crisp 90-degree 3D faces on hover."),
  'fancy-letter-swap-forward-anim': ui(["framer-motion"], [
    "Render primary and duplicate secondary spans per character inside an overflow-hidden slot.",
    "Animate y transforms in staggered sequence using useAnimate and reset instantaneously.",
  ], "Letters roll cleanly in sequence on hover."),
  'fancy-letter-swap-pingpong-anim': ui(["framer-motion"], [
    "Animate primary and secondary letter spans between 0% and ±100% y on hover start and end.",
    "Keep animations GPU-only using transform y.",
  ], "Letters swap on hover enter and reverse smoothly on leave."),
  'fancy-random-letter-swap-forward-anim': ui(["framer-motion"], [
    "Shuffle character indices inside the hover handler so renders stay pure.",
    "Trigger staggered y-axis animations per character class and reset after completion.",
  ], "Letters roll in a fresh random order on each hover."),
  'fancy-random-letter-swap-pingpong-anim': ui(["framer-motion"], [
    "Store shuffled index order in a ref on hover start and reuse it on hover end.",
    "Animate y transforms for primary and secondary letter layers.",
  ], "Letters swap in random order on enter and unwind on leave."),
  'fancy-scramble-hover': ui(["framer-motion"], [
    "Run an interval while hovered that replaces unrevealed glyphs with random characters.",
    "Support sequential reveal from start, end, or center, and reset cleanly on pointer leave.",
  ], "Characters scramble smoothly and settle back to the exact string."),
  'fancy-scramble-in': ui(["framer-motion"], [
    "Increment revealed character count on an interval while appending random trailing glyphs.",
    "Expose start and reset methods via forwardRef.",
  ], "Text decodes left-to-right with leading scramble glyphs."),
  'fancy-scroll-and-swap-text': ui(["framer-motion"], [
    "Track scrollYProgress on the container and smooth it with useSpring.",
    "Transform progress into y percentages for primary and replacement spans inside an overflow-hidden box.",
  ], "Text swaps smoothly in sync with scroll position."),
  'fancy-text-along-path': ui(["framer-motion"], [
    "Render an SVG path with an id and two offset textPath elements for seamless wrapping.",
    "Use SVG animate on startOffset in auto mode or bind scroll progress in scroll mode.",
  ], "Text flows seamlessly along the curve without clipping."),
  'fancy-text-cursor-proximity': ui(["framer-motion"], [
    "Measure each letter span center against pointer coordinates in useAnimationFrame.",
    "Apply falloff interpolation directly to transform and opacity without React re-renders.",
  ], "Letters smoothly lift and brighten near the cursor."),
  'fancy-text-highlighter': ui(["framer-motion"], [
    "Animate CSS backgroundSize on a linear-gradient highlight with boxDecorationBreak: clone.",
    "Set backgroundPosition from direction so the wipe originates from the chosen edge.",
  ], "Highlight sweeps cleanly across inline text."),
  'fancy-text-rotate': ui(["framer-motion"], [
    "Wrap the active phrase in AnimatePresence mode=\"wait\" and split into grapheme spans.",
    "Expose next, previous, jumpTo, and reset via forwardRef.",
  ], "Phrases transition cleanly without layout jumps."),
  'fancy-underline-center': ui(["framer-motion"], [
    "Position a full-width underline bar at the bottom with transformOrigin: center.",
    "Animate scaleX from 0 to 1 on hover.",
  ], "Underline grows smoothly from center to both edges."),
  'fancy-underline-comes-in-goes-out': ui(["framer-motion"], [
    "Animate scaleX to 1 from the entry origin, then flip transformOrigin to the opposite edge and animate scaleX to 0.",
  ], "Underline enters from one side and exits cleanly out the opposite side."),
  'fancy-underline-goes-out-comes-in': ui(["framer-motion"], [
    "Start with scaleX: 1; on hover flip transformOrigin to exit edge, animate scaleX to 0, then flip back and animate to 1.",
  ], "Underline wipes away and returns smoothly on hover."),
  'fancy-underline-to-background': ui(["framer-motion"], [
    "Animate scaleY from underlineScale to 1 with transformOrigin: bottom.",
    "Simultaneously transition foreground text color to targetTextColor.",
  ], "Underline expands upward into a solid badge with legible inverted text."),
  'fancy-variable-font-and-cursor': ui(["framer-motion"], [
    "Normalize cursor x/y inside containerRef in useAnimationFrame.",
    "Interpolate axis values and write fontVariationSettings directly to the text element.",
  ], "Font weight responds smoothly to cursor position."),
  'fancy-variable-font-cursor-proximity': ui(["framer-motion"], [
    "Parse axis pairs from from/to variation strings.",
    "In useAnimationFrame, compute falloff per letter and update fontVariationSettings.",
  ], "Characters thicken smoothly as the pointer approaches."),
  'fancy-variable-font-hover-by-letter': ui(["framer-motion"], [
    "Split label into letter spans and animate fontVariationSettings with Framer Motion stagger on hover.",
  ], "Weight wave travels cleanly across letters on hover in and out."),
  'fancy-variable-font-hover-by-random-letter': ui(["framer-motion"], [
    "Generate a deterministic shuffled index permutation for character delays.",
    "Drive hover and initial variants per letter with staggered delays.",
  ], "Letters thicken in scattered order on hover."),
  'fancy-vertical-cut-reveal': ui(["framer-motion"], [
    "Wrap each segment in an overflow-hidden mask and animate y from ±100% to 0.",
    "Expose startAnimation and reset via forwardRef.",
  ], "Words or characters slice cleanly into view from their masked baseline."),
  'paper-mesh-gradient': ui(["@paper-design/shaders-react"], [
    "Mount MeshGradient from @paper-design/shaders-react inside a full-bleed relative container.",
    "Supply a 4-stop monochrome + #007AFF palette and tune distortion and swirl.",
    "Force speed={0} when useReducedMotion() returns true.",
  ], "Shader fills container without clipping and pauses cleanly when reduced motion is active."),
  'paper-smoke-ring': ui(["@paper-design/shaders-react"], [
    "Mount SmokeRing from @paper-design/shaders-react with explicit colorBack and colors.",
    "Adjust noiseScale and thickness for crisp silhouette contrast.",
    "Disable animation via speed={0} under prefers-reduced-motion.",
  ], "Smoke ring stays centered with high contrast in both Dark and Light modes."),
  'paper-neuro-noise': ui(["@paper-design/shaders-react"], [
    "Render NeuroNoise with colorFront, colorMid (#007AFF), and colorBack.",
    "Tune brightness and contrast so filaments read clearly without blowing out.",
    "Respect useReducedMotion() by passing speed={0}.",
  ], "Neural filaments render smoothly at 60fps and freeze on reduced motion."),
  'paper-dot-orbit': ui(["@paper-design/shaders-react"], [
    "Mount DotOrbit with a 4-color monochrome + blue array.",
    "Configure size and spreading for balanced density.",
    "Set speed={0} when useReducedMotion() is true.",
  ], "Orbiting dots maintain crisp edges across DPRs and pause cleanly."),
  'paper-dot-grid': ui(["@paper-design/shaders-react"], [
    "Mount DotGrid from @paper-design/shaders-react.",
    "Configure gapX, gapY, and size for a crisp architectural grid.",
    "Expose colorBack, colorFill, and colorStroke for theme switching.",
  ], "Grid dots align without aliasing at 1x and 2x device pixel ratios."),
  'paper-simplex-noise': ui(["@paper-design/shaders-react"], [
    "Mount SimplexNoise with a 5-step monochrome + blue ramp.",
    "Set stepsPerColor={2} and softness={0} for crisp contour lines.",
    "Gate speed to 0 when useReducedMotion() is active.",
  ], "Contour bands render cleanly without banding artifacts."),
  'paper-metaballs': ui(["@paper-design/shaders-react"], [
    "Mount Metaballs with monochrome + #007AFF colors.",
    "Set count={10} and size={0.83} for balanced negative space.",
    "Respect useReducedMotion() by passing speed={0}.",
  ], "Metaballs merge smoothly without clipped edges inside the container."),
  'paper-waves': ui(["@paper-design/shaders-react"], [
    "Mount Waves from @paper-design/shaders-react.",
    "Use #007AFF for colorFront against neutral-950 or neutral-50.",
    "Keep frequency, amplitude, and spacing configurable via props.",
  ], "Wave bands render sharply across container aspect ratios."),
  'paper-perlin-noise': ui(["@paper-design/shaders-react"], [
    "Mount PerlinNoise with a high-contrast monochrome + blue pair.",
    "Tune proportion and softness for subtle cloud-like structure.",
    "Set speed={0} when useReducedMotion() is true.",
  ], "Noise evolves smoothly without visible tiling seams."),
  'paper-voronoi': ui(["@paper-design/shaders-react"], [
    "Mount Voronoi with #007AFF and monochrome cell/gap colors.",
    "Set distortion={0.4} and gap={0.04} for crisp cellular facets.",
    "Respect useReducedMotion() via speed={0}.",
  ], "Voronoi cells animate smoothly with clean anti-aliased gaps."),
  'paper-warp': ui(["@paper-design/shaders-react"], [
    "Mount Warp with a 4-stop neutral + blue palette.",
    "Configure swirl={0.8} and distortion={0.25} for fluid motion.",
    "Pause when useReducedMotion() is true.",
  ], "Warp shader renders fluidly with zero color bleeding outside the palette."),
  'paper-god-rays': ui(["@paper-design/shaders-react"], [
    "Mount GodRays with #007AFF bloom and monochrome/blue rays.",
    "Tune density and intensity for balanced contrast.",
    "Set speed={0} under reduced motion.",
  ], "Light shafts radiate cleanly without harsh banding."),
  'paper-spiral': ui(["@paper-design/shaders-react"], [
    "Mount Spiral with high-contrast #007AFF/#4DA3FF on neutral.",
    "Configure density={1} and strokeWidth={0.5}.",
    "Pass speed={0} when useReducedMotion() returns true.",
  ], "Spiral curves remain crisp at the center and edges."),
  'paper-swirl': ui(["@paper-design/shaders-react"], [
    "Mount Swirl with 3 monochrome + blue band colors.",
    "Set bandCount={4} and twist={0.1}.",
    "Respect useReducedMotion() with speed={0}.",
  ], "Vortex bands animate smoothly without moire."),
  'paper-dithering': ui(["@paper-design/shaders-react"], [
    "Mount Dithering with type=\"4x4\" and shape=\"sphere\".",
    "Use #007AFF for colorFront against neutral-950 or neutral-50.",
    "Disable animation when useReducedMotion() is true.",
  ], "Ordered dither pixels stay razor-sharp without blur."),
  'paper-grain-gradient': ui(["@paper-design/shaders-react"], [
    "Mount GrainGradient with monochrome + blue stops and noise={0.25}.",
    "Use shape=\"corners\" for balanced corner washes.",
    "Set speed={0} under reduced motion.",
  ], "Grain texture reads crisply without muddying the gradient."),
  'paper-pulsing-border': ui(["@paper-design/shaders-react"], [
    "Mount PulsingBorder with #007AFF, #4DA3FF, and neutral contrast.",
    "Set roundness={0.25} and thickness={0.1}.",
    "Respect useReducedMotion() via speed={0}.",
  ], "Pulsing border centers cleanly inside the frame."),
  'paper-color-panels': ui(["@paper-design/shaders-react"], [
    "Mount ColorPanels with a 5-stop monochrome + blue palette.",
    "Configure density={3} for clean architectural rhythm.",
    "Pause animation when useReducedMotion() is true.",
  ], "Panels glide smoothly without z-fighting or clipped edges."),
  'paper-static-mesh-gradient': ui(["@paper-design/shaders-react"], [
    "Mount StaticMeshGradient for a zero-CPU-overhead static background.",
    "Pass a 4-stop monochrome + #007AFF palette.",
    "Expose Dark/Light presets cleanly.",
  ], "Static mesh renders immediately with zero ongoing frame loop."),
  'paper-static-radial-gradient': ui(["@paper-design/shaders-react"], [
    "Mount StaticRadialGradient with #007AFF and monochrome stops.",
    "Configure radius={0.8} and focalDistance={0.99}.",
    "Toggle colorBack between Dark and Light.",
  ], "Radial glow renders smoothly without 8-bit color banding."),
  'paper-paper-texture': ui(["@paper-design/shaders-react"], [
    "Mount PaperTexture with neutral paper, shadow, and backdrop tokens.",
    "Tune roughness, fiber, folds, and wrinkles for realistic stock.",
    "Provide Light and Dark paper stock presets.",
  ], "Paper creases and fibers read crisply at native resolution."),
  'paper-fluted-glass': ui(["@paper-design/shaders-react"], [
    "Mount FlutedGlass with image=\"/images/arch/vase.jpg\".",
    "Configure prism distortionShape and lines rib pattern.",
    "Use pure neutral shadow and highlight colors.",
  ], "Image loads and refracts cleanly across vertical flutes."),
  'paper-water': ui(["@paper-design/shaders-react"], [
    "Mount Water with image=\"/images/arch/vase.jpg\".",
    "Configure waves={0.3} and caustic={0.1} for gentle ripples.",
    "Respect useReducedMotion() via speed={0}.",
  ], "Caustic highlights shimmer smoothly over the image."),
  'paper-image-dithering': ui(["@paper-design/shaders-react"], [
    "Mount ImageDithering with image=\"/images/cats/moon-cat.jpg\".",
    "Map shadows, midtones, and highlights to monochrome + #007AFF.",
    "Use type=\"8x8\" and size={2} for crisp retro-digital texture.",
  ], "Cat portrait renders with sharp ordered dither pixels."),
  'paper-lens-distortion': ui(["@paper-design/shaders-react"], [
    "Mount LensDistortion with image=\"/images/arch/vase.jpg\".",
    "Tune spread, count, dispersion, and swirl for optical depth.",
    "Wrap in a responsive container with overflow-hidden.",
  ], "Optical lens rings distort the image cleanly without edge clipping."),
  'paper-heatmap': ui(["@paper-design/shaders-react"], [
    "Mount Heatmap with image=\"/images/cats/moon-cat.jpg\".",
    "Map the 7-stop thermal ramp to pure greys and #007AFF/#4DA3FF.",
    "Respect useReducedMotion() via speed={0}.",
  ], "Thermal contours animate smoothly around the subject."),
  'paper-liquid-metal': ui(["@paper-design/shaders-react"], [
    "Mount LiquidMetal with shape=\"diamond\" and monochrome metallic contrast.",
    "Tune distortion={0.07} and repetition={2}.",
    "Set speed={0} when useReducedMotion() is true.",
  ], "Chrome highlights flow smoothly across the diamond silhouette."),
  'paper-halftone-dots': ui(["@paper-design/shaders-react"], [
    "Mount HalftoneDots with image=\"/images/cats/moon-cat.jpg\".",
    "Use neutral ink and paper colors with hex grid and gooey dots.",
    "Expose Light/Dark print presets.",
  ], "Halftone dots clearly resolve the cat portrait at container size."),
  'paper-halftone-cmyk': ui(["@paper-design/shaders-react"], [
    "Mount HalftoneCmyk with image=\"/images/cats/moon-cat.jpg\".",
    "Map C/M/Y/K plates to #007AFF and pure greyscale inks.",
    "Use type=\"ink\" and size={0.2} for crisp print texture.",
  ], "Halftone ink rosettes render cleanly without off-palette hues."),
  'paper-gem-smoke': ui(["@paper-design/shaders-react"], [
    "Mount GemSmoke with shape=\"diamond\" and monochrome + blue smoke.",
    "Set size={0.8} for balanced framing.",
    "Respect useReducedMotion() via speed={0}.",
  ], "Faceted gem and smoke aura render smoothly without clipping."),
  'rb-split-text': ui(["framer-motion"], [
    "Split the input string into words or characters and wrap each in an overflow-hidden inline-block mask.",
    "Animate each inner span from yOffset and opacity 0 to y 0 and opacity 1 with staggered delays.",
    "Preserve screen-reader text in an sr-only span and skip motion when useReducedMotion is true.",
  ], "Characters rise cleanly without clipping descenders or shifting layout."),
  'rb-blur-text': ui(["framer-motion"], [
    "Split the string into units and animate filter blur(10px) -> blur(0px) alongside opacity and y.",
    "Respect useReducedMotion by starting directly in the sharp resting state.",
  ], "Text sharpens smoothly with zero layout jump."),
  'rb-circular-text': ui(["framer-motion"], [
    "Position each character around the center using rotate(i * step) and translateY(-radius).",
    "Rotate the parent container continuously with Framer Motion and adjust duration or pause on hover.",
  ], "Ring spins smoothly around the center dot and responds to hover mode."),
  'rb-text-type': ui(["framer-motion"], [
    "Drive character count and deleting state with a timeout effect.",
    "Render a 2px accent caret beside the active slice and show the first phrase statically under reduced motion.",
  ], "Phrases type, pause, delete, and advance cleanly."),
  'rb-shuffle': ui(["framer-motion"], [
    "Run an interval that locks one character every three ticks while cycling unrevealed indices through a glyph pool.",
    "Preserve spaces and use tabular-nums to prevent horizontal jitter.",
  ], "Characters lock sequentially without width jitter."),
  'rb-text-pressure': ui(["framer-motion"], [
    "Measure pointer X relative to container width and compute normalized distance to each letter center.",
    "Interpolate scaleX, scaleY, and accent color highlight per character.",
  ], "Letters smoothly stretch and tint blue near the pointer."),
  'rb-curved-loop': ui(["framer-motion"], [
    "Define an SVG quadratic Bezier path in defs and bind a textPath to it.",
    "Animate startOffset from 0% to -33.33% for a seamless infinite loop.",
  ], "Text flows smoothly along the curve with no seam jump."),
  'rb-fuzzy-text': ui(["framer-motion"], [
    "Draw crisp text into an offscreen canvas when text or size changes.",
    "Copy 2px horizontal slices onto the stage canvas with sinusoidal X offsets each frame.",
  ], "Scanlines shimmer smoothly and pause offscreen via RbCanvasStage."),
  'rb-falling-text': ui(["framer-motion"], [
    "Split the sentence into word spans and assign deterministic dropY, driftX, and rotation.",
    "Animate each word with a spring transition when activated.",
  ], "Words tumble to the floor and reset cleanly."),
  'rb-text-cursor': ui(["framer-motion"], [
    "Track pointer distance from the last stamp and append a new point when minDistance is exceeded.",
    "Animate each stamp's opacity and scale out with AnimatePresence.",
  ], "Stamps follow movement direction and fade without clutter."),
  'rb-decrypted-text': ui(["framer-motion"], [
    "Increment a revealed index on an interval while rendering unrevealed characters from a symbol set.",
    "Tint unrevealed glyphs with --component-accent.",
  ], "Cipher resolves left to right into crisp monospace text."),
  'rb-variable-proximity': ui(["framer-motion"], [
    "Compute distance from the pointer to each character's estimated center.",
    "Map proximity to fontWeight (400..800), scale, translateY, and accent color.",
  ], "Letters swell and lift smoothly near the pointer."),
  'rb-scrambled-text': ui(["framer-motion"], [
    "Track pointer coordinates and advance a tick counter on move.",
    "Replace characters inside the radius with deterministic symbols in accent blue.",
  ], "Only characters near the pointer scramble and restore on leave."),
  'rb-rotating-text': ui(["framer-motion"], [
    "Cycle an active index on an interval and render the current word inside AnimatePresence mode=\"wait\".",
    "Clip vertical entry/exit inside an overflow-hidden accent pill.",
  ], "Phrases swap smoothly without clipping descenders."),
  'rb-animated-content': ui(["framer-motion"], [
    "Use Framer Motion whileInView with viewport={{ once: true }} to animate x/y, scale, and opacity.",
    "Bypass initial offsets when useReducedMotion is active.",
  ], "Content settles smoothly along the chosen axis."),
  'rb-fade-content': ui(["framer-motion"], [
    "Animate opacity and filter blur on whileInView with once: true.",
    "Skip blur and delay when reduced motion is preferred.",
  ], "Surface fades in cleanly without layout shift."),
  'rb-pixel-transition': ui(["framer-motion"], [
    "Overlay a CSS grid of cells with deterministic pseudo-random delays.",
    "Pulse cell opacity [0, 1, 0] when toggling between firstContent and secondContent.",
  ], "Pixel tiles sweep across the card on hover or click."),
  'rb-magnet-lines': ui(["framer-motion"], [
    "Compute atan2(dy, dx) from each cell center to the pointer coordinates.",
    "Rotate each 2px needle via transform and tint needles within 85px in --component-accent.",
  ], "Needles point smoothly toward the cursor."),
  'rb-star-border': ui(["framer-motion"], [
    "Place a rotating conic-gradient span behind a 1.5px-inset surface cap.",
    "Pause the orbit automatically when reduced motion is enabled.",
  ], "Accent arc orbits smoothly around the button perimeter."),
  'rb-logo-loop': ui(["framer-motion"], [
    "Duplicate the item list and animate x from 0% to -50% in a linear infinite loop.",
    "Apply a horizontal linear-gradient maskImage for soft edge fading.",
  ], "Marquee loops seamlessly and pauses on hover."),
  'rb-target-cursor': ui(["framer-motion"], [
    "Measure the active button's bounding box relative to the stage container.",
    "Animate an absolutely positioned reticle frame to match x, y, width, and height.",
  ], "Reticle snaps cleanly on both hover and keyboard focus."),
  'rb-metallic-paint': ui(["framer-motion"], [
    "Create a multi-stop greyscale linear gradient angled by pointer position.",
    "Fill and stroke the centered display wordmark inside RbCanvasStage.",
  ], "Specular highlight glides smoothly across the letters."),
  'rb-crosshair': ui(["framer-motion"], [
    "Track local pointer x/y and position 1px horizontal and vertical lines using translateX/translateY.",
    "Render a small ring at the intersection and hide lines on pointer leave.",
  ], "Guides track the pointer with zero layout reflow."),
  'rb-ribbons': ui(["framer-motion"], [
    "Maintain a capped ring of recent pointer coordinates.",
    "Stroke offset paths in #007AFF and neutral grey each frame, trimming tail points when idle.",
  ], "Ribbons glide smoothly and taper off when the pointer stops."),
  'rb-splash-cursor': ui(["framer-motion"], [
    "Spawn particles proportional to pointer velocity and down state.",
    "Integrate velocity with damping, expand radius, and fade alpha over time.",
  ], "Droplets expand and fade smoothly without exceeding the particle cap."),
  'rb-cubes': ui(["framer-motion"], [
    "Track the active cell index and compute Manhattan distance to all other cells.",
    "Spring-animate rotateX, rotateY, and scale on cells within distance 1.",
  ], "Hovered cube highlights in blue and tilts adjacent neighbors."),
  'rb-shape-blur': ui(["framer-motion"], [
    "Translate a blurred accent ring proportionally to pointer offset from center.",
    "Pair with a sharp inner hairline border of matching border-radius.",
  ], "Halo glides smoothly behind the crisp outline."),
  'rb-pixel-trail': ui(["framer-motion"], [
    "Quantize pointer coordinates into grid keys and store alpha in a Map.",
    "Decay alpha each frame and draw filled rectangles for active cells.",
  ], "Cells illuminate instantaneously and fade smoothly."),
  'rb-meta-balls': ui(["framer-motion"], [
    "Sum inverse-square distance fields for 5 orbiting centers plus the pointer in a fragment shader.",
    "Threshold the field with smoothstep and tint the rim using uAccent.",
  ], "Droplets coalesce smoothly at 60fps and respect dark/light themes."),
  'rb-blob-cursor': ui(["framer-motion"], [
    "Apply an SVG feGaussianBlur + feColorMatrix alpha-threshold filter to a container.",
    "Animate three staggered spring circles inside the filtered layer.",
  ], "Trailing circles fuse organically without clipping."),
  'rb-flying-posters': ui(["framer-motion"], [
    "Render cards in a perspective container and compute offset from the active index.",
    "Spring-animate rotateY, y, scale, and zIndex per card.",
  ], "Side posters angle inward and the active card pops forward."),
  'rb-profile-card': ui(["framer-motion"], [
    "Compute normalized pointer coordinates inside the card to drive perspective rotateX/rotateY.",
    "Position a subtle radial-gradient accent sheen at the pointer.",
  ], "Card tilts smoothly and resets on pointer leave."),
  'rb-decay-card': ui(["framer-motion"], [
    "Define an SVG feTurbulence + feDisplacementMap filter.",
    "Toggle displacement scale on hover while keeping foreground typography sharp.",
  ], "Inner frame warps organically while text remains legible."),
  'rb-pixel-card': ui(["framer-motion"], [
    "Precompute radial distance delays for a cols x rows overlay grid.",
    "Animate cell opacity and scale on hover.",
  ], "Pixel grid radiates cleanly behind the card copy."),
  'rb-reflective-card': ui(["framer-motion"], [
    "Track normalized pointer percentage coordinates on move.",
    "Apply a 240px white radial-gradient specular highlight at the pointer.",
  ], "Specular highlight tracks smoothly and disappears on leave."),
  'rb-fluid-glass': ui(["framer-motion"], [
    "Track pointer coordinates inside the stage and spring-animate a backdrop-blur-md pill.",
    "Keep the lens pointer-events-none so hover remains uninterrupted.",
  ], "Glass lens blurs the underlying text smoothly as it moves."),
  'rb-masonry': ui(["framer-motion"], [
    "Use CSS columns-2 sm:columns-3 with break-inside-avoid cards.",
    "Stagger card fade/rise animations on mount.",
  ], "Cards pack cleanly into columns without breaking across gaps."),
  'rb-bounce-cards': ui(["framer-motion"], [
    "Lay out overlapping cards with negative horizontal spacing and fanned base rotation.",
    "Push cards left/right of the hovered index and lift the active card.",
  ], "Neighbors part cleanly and the focused card pops forward."),
  'rb-chroma-grid': ui(["framer-motion"], [
    "Track pixel pointer coordinates relative to the grid container.",
    "Paint a 220px radial-gradient accent glow behind the surface cards.",
  ], "Spotlight illuminates card borders and gutters smoothly."),
  'rb-bubble-menu': ui(["framer-motion"], [
    "Toggle an AnimatePresence container of pill buttons with staggered spring scale.",
    "Mark the active item with --component-accent.",
  ], "Bubbles spring in/out cleanly and update the active label."),
  'rb-card-nav': ui(["framer-motion"], [
    "Render a compact header bar with an aria-expanded toggle button.",
    "Animate the three-column card drawer with AnimatePresence.",
  ], "Drawer expands/collapses cleanly and highlights the active item."),
  'rb-pill-nav': ui(["framer-motion"], [
    "Render tab buttons inside a sunken pill track.",
    "Use a unique useId() layoutId on the active accent pill background.",
  ], "Active pill glides smoothly between tabs with spring physics."),
  'rb-staggered-menu': ui(["framer-motion"], [
    "Animate list items sequentially with delay: i * 0.05 inside AnimatePresence.",
    "Highlight the selected row in --component-accent.",
  ], "Rows stagger in smoothly and respond to keyboard/mouse selection."),
  'rb-flowing-menu': ui(["framer-motion"], [
    "Crossfade the static row label to an accent-filled infinite marquee strip on hover/focus.",
  ], "Marquee activates cleanly on both hover and keyboard focus."),
  'rb-infinite-menu': ui(["framer-motion"], [
    "Compute modular shortest-path offset for each item around the active index.",
    "Spring-animate x, scale, and opacity.",
  ], "Carousel wraps seamlessly in both directions."),
  'rb-gooey-nav': ui(["framer-motion"], [
    "Attach an SVG feGaussianBlur + feColorMatrix filter to the shared-layout active span.",
    "Disable the filter when reduced motion is preferred.",
  ], "Active capsule stretches cleanly between items."),
  'rb-circular-gallery': ui(["framer-motion"], [
    "Place cards at rotateY(i * step) translateZ(145px) inside a preserve-3d stage.",
    "Spring-animate the stage's rotateY angle.",
  ], "Cards orbit smoothly in 3D space."),
  'rb-card-swap': ui(["framer-motion"], [
    "Maintain an order index array and rotate the front index to the end on click.",
    "Animate each card's stack offset, scale, and zIndex with springs.",
  ], "Top card cycles cleanly to the back of the stack."),
  'rb-tilted-card': ui(["framer-motion"], [
    "Map pointer position relative to card bounds into rotateX and rotateY.",
    "Reset to 0 degrees and scale 1 on pointer leave.",
  ], "Card tilts smoothly and rests flat on leave."),
  'rb-liquid-chrome': ui(["framer-motion"], [
    "Iteratively warp UV coordinates with sin/cos waves in a WebGL fragment shader.",
    "Mix greyscale chrome folds with uAccent specular highlights.",
  ], "Shader runs smoothly and pauses offscreen via RbShaderStage."),
  'rb-iridescence': ui(["framer-motion"], [
    "Combine directional sine waves with radial distance rings from uPointer.",
    "Blend neutral luminance with uAccent.",
  ], "Interference rings respond to pointer movement."),
  'rb-liquid-ether': ui(["framer-motion"], [
    "Compute exponential falloff around uPointer combined with low-frequency swirl.",
    "Blend from dark or light background using uDark.",
  ], "Plume tracks pointer and adapts to light/dark themes."),
  'rb-color-bends': ui(["framer-motion"], [
    "Modulate vertical UV bands with sinusoidal bends over time.",
    "Mix neutral ramp steps with uAccent highlights.",
  ], "Bands flow smoothly without harsh aliasing."),
  'rb-faulty-terminal': ui(["framer-motion"], [
    "Step a quantized time hash across a 14x18px character grid.",
    "Highlight sparse cells in #4DA3FF against #0A0A0A.",
  ], "Glyphs flicker cleanly and freeze under reduced motion."),
  'rb-floating-lines': ui(["framer-motion"], [
    "Sample sinusoidal waves across the canvas width and add pointer-Y deflection.",
    "Highlight the center line in #007AFF.",
  ], "Lines undulate smoothly and bow on hover."),
  'rb-light-pillar': ui(["framer-motion"], [
    "Compute exponential falloff from a gently swaying vertical axis.",
    "Layer a tight white core over a wider uAccent glow.",
  ], "Beam glows cleanly on dark surfaces."),
  'rb-grainient': ui(["framer-motion"], [
    "Blend a slow-moving trigonometric gradient with a per-pixel hash grain.",
    "Adapt base luminance with uDark.",
  ], "Film grain stays subtle and theme-aware."),
  'rb-dark-veil': ui(["framer-motion"], [
    "Evaluate smooth trigonometric waves in a dark luminance range (0.08..0.18).",
    "Add subtle uAccent tint on wave crests.",
  ], "Mist stays low-contrast and unobtrusive."),
  'rb-galaxy': ui(["framer-motion"], [
    "Precompute golden-angle star orbits and advance angles by elapsed time.",
    "Offset the orbit center slightly toward the pointer.",
  ], "Stars orbit smoothly with accent-blue highlights."),
  'rb-lightning': ui(["framer-motion"], [
    "Displace a vertical axis with high-frequency sine harmonics.",
    "Shade inverse distance to the arc with uAccent and a bright core.",
  ], "Arc crackles smoothly without harsh clipping."),
  'rb-ballpit': ui(["framer-motion"], [
    "Simulate gravity, wall bounces, and radial pointer repulsion on each frame.",
    "Render spheres in neutral grey with every fifth sphere in #007AFF.",
  ], "Spheres bounce naturally and scatter on pointer contact."),
  'rb-squares': ui(["framer-motion"], [
    "Scroll grid origin diagonally modulo squareSize.",
    "Fill the cell under the pointer with translucent #007AFF.",
  ], "Grid scrolls seamlessly and highlights the hovered cell."),
  'rb-grid-distortion': ui(["framer-motion"], [
    "Displace grid vertices radially using an exponential falloff from pointer coordinates.",
    "Stroke horizontal and vertical polylines.",
  ], "Grid bends smoothly around the cursor."),
  'rb-balatro': ui(["framer-motion"], [
    "Compute polar angle twisted by radius and time.",
    "Mix charcoal tones with uAccent along spiral crests.",
  ], "Spiral rotates smoothly at 60fps."),
  'rb-threads': ui(["framer-motion"], [
    "Envelope sine waves with sin(nx * PI) so endpoints stay anchored.",
    "Add pointer-Y deflection and highlight every fourth thread in #007AFF.",
  ], "Threads stay pinned at edges and flex smoothly."),
  'rb-grid-motion': ui(["framer-motion"], [
    "Animate each row's x position in alternating directions with easeInOut.",
    "Freeze motion when useReducedMotion is active.",
  ], "Rows drift smoothly without clipping tile borders."),
  'rb-laser-flow': ui(["framer-motion"], [
    "Combine a sharp central exponential beam with a flowing sinusoidal mist.",
    "Tint the mist with uAccent.",
  ], "Laser beam glows crisply across the stage."),
  'rb-line-waves': ui(["framer-motion"], [
    "Draw stacked sine curves with progressively increasing amplitude and phase offset.",
    "Stroke the outermost wave in #007AFF.",
  ], "Waves ripple smoothly across the canvas."),
  'rb-shape-grid': ui(["framer-motion"], [
    "Iterate grid cells and check distance to pointer.",
    "Increase radius and switch fill to #007AFF within 85px.",
  ], "Shapes pop cleanly near the cursor."),
  'rb-grid-scan': ui(["framer-motion"], [
    "Draw a 28px hairline grid over #0A0A0A.",
    "Sweep a vertical linear-gradient beam and #4DA3FF hairline across the height.",
  ], "Scanner beam sweeps smoothly and pauses offscreen."),
  'cult-bg-animate-button': ui(["framer-motion","lucide-react"], [
    "Create CultBgAnimateButton using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-bg-media': ui(["framer-motion","lucide-react"], [
    "Create CultBgMedia using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-bg-animated-fractal-dot-grid': ui(["framer-motion","lucide-react"], [
    "Create CultBgAnimatedFractalDotGrid using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-bg-animated-gradient': ui(["framer-motion","lucide-react"], [
    "Create CultBgAnimatedGradient using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-bg-image-texture': ui(["framer-motion","lucide-react"], [
    "Create CultBgImageTexture using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-stripe-bg-guides': ui(["framer-motion","lucide-react"], [
    "Create CultStripeBgGuides using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-texture-overlay': ui(["framer-motion","lucide-react"], [
    "Create CultTextureOverlay using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-shader-lens-blur': ui(["framer-motion","lucide-react","three"], [
    "Create CultShaderLensBlur using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-hero-dithering': ui(["framer-motion","lucide-react","@paper-design/shaders-react"], [
    "Create CultHeroDithering using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-hero-color-panel': ui(["framer-motion","lucide-react","@paper-design/shaders-react"], [
    "Create CultHeroColorPanel using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-hero-static-radial-gradient': ui(["framer-motion","lucide-react","@paper-design/shaders-react"], [
    "Create CultHeroStaticRadialGradient using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-hero-liquid-metal': ui(["framer-motion","lucide-react","@paper-design/shaders-react"], [
    "Create CultHeroLiquidMetal using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-gradient-heading': ui(["framer-motion","lucide-react"], [
    "Create CultGradientHeading using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-text-gif': ui(["framer-motion","lucide-react"], [
    "Create CultTextGif using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-pixel-heading-character': ui(["framer-motion","lucide-react"], [
    "Create CultPixelHeadingCharacter using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-pixel-heading-word': ui(["framer-motion","lucide-react"], [
    "Create CultPixelHeadingWord using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-pixel-paragraph-words': ui(["framer-motion","lucide-react"], [
    "Create CultPixelParagraphWords using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-pixel-paragraph-words-inverse': ui(["framer-motion","lucide-react"], [
    "Create CultPixelParagraphWordsInverse using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-neumorph-eyebrow': ui(["framer-motion","lucide-react"], [
    "Create CultNeumorphEyebrow using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-gradient-button-group': ui(["framer-motion","lucide-react"], [
    "Create CultGradientButtonGroup using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-organic-button': ui(["framer-motion","lucide-react"], [
    "Create CultOrganicButton using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-base-select': ui(["framer-motion","lucide-react"], [
    "Create CultBaseSelect using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-base-tooltip': ui(["framer-motion","lucide-react"], [
    "Create CultBaseTooltip using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-color-picker': ui(["framer-motion","lucide-react"], [
    "Create CultColorPicker using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-file-icons': ui(["framer-motion","lucide-react"], [
    "Create CultFileIcons using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-search': ui(["framer-motion","lucide-react"], [
    "Create CultHaloSearch using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-button': ui(["framer-motion","lucide-react"], [
    "Create CultHaloButton using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-card': ui(["framer-motion","lucide-react"], [
    "Create CultHaloCard using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-tabs': ui(["framer-motion","lucide-react"], [
    "Create CultHaloTabs using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-toggle-group': ui(["framer-motion","lucide-react"], [
    "Create CultHaloToggleGroup using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-input': ui(["framer-motion","lucide-react"], [
    "Create CultHaloInput using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-field': ui(["framer-motion","lucide-react"], [
    "Create CultHaloField using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-badge': ui(["framer-motion","lucide-react"], [
    "Create CultHaloBadge using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-halo-select': ui(["framer-motion","lucide-react"], [
    "Create CultHaloSelect using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-tweet-grid': ui(["framer-motion","lucide-react"], [
    "Create CultTweetGrid using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-dither-image': ui(["framer-motion","lucide-react"], [
    "Create CultDitherImage using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-expandable': ui(["framer-motion","lucide-react"], [
    "Create CultExpandable using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-hover-video-player': ui(["framer-motion","lucide-react"], [
    "Create CultHoverVideoPlayer using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-youtube-video-player': ui(["framer-motion","lucide-react"], [
    "Create CultYoutubeVideoPlayer using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-ai-instructions': ui(["framer-motion","lucide-react"], [
    "Create CultAiInstructions using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-intro-disclosure': ui(["framer-motion","lucide-react"], [
    "Create CultIntroDisclosure using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-onboarding': ui(["framer-motion","lucide-react"], [
    "Create CultOnboarding using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-mock-browser-window': ui(["framer-motion","lucide-react"], [
    "Create CultMockBrowserWindow using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-shadow-card': ui(["framer-motion","lucide-react"], [
    "Create CultShadowCard using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-organic-card': ui(["framer-motion","lucide-react"], [
    "Create CultOrganicCard using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-organic-card-small': ui(["framer-motion","lucide-react"], [
    "Create CultOrganicCardSmall using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-apple-iphone-17-pro': ui(["framer-motion","lucide-react"], [
    "Create CultAppleIphone17Pro using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-apple-watch-ultra': ui(["framer-motion","lucide-react"], [
    "Create CultAppleWatchUltra using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-mac-screen': ui(["framer-motion","lucide-react"], [
    "Create CultMacScreen using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-apple-pro-display-xdr': ui(["framer-motion","lucide-react"], [
    "Create CultAppleProDisplayXdr using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-marketing-hero-analytics': ui(["framer-motion","lucide-react"], [
    "Create CultMarketingHeroAnalytics using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-marketing-feature-code': ui(["framer-motion","lucide-react"], [
    "Create CultMarketingFeatureCode using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-feature-sticky-section': ui(["framer-motion","lucide-react"], [
    "Create CultFeatureStickySection using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-svg-shapes': ui(["framer-motion","lucide-react"], [
    "Create CultSvgShapes using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-svg-shapes-animated': ui(["framer-motion","lucide-react"], [
    "Create CultSvgShapesAnimated using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-svg-bands': ui(["framer-motion","lucide-react"], [
    "Create CultSvgBands using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-squiggle-arrow': ui(["framer-motion","lucide-react"], [
    "Create CultSquiggleArrow using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-gateway-endpoint-illustration': ui(["framer-motion","lucide-react"], [
    "Create CultGatewayEndpointIllustration using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-gateway-route-illustration': ui(["framer-motion","lucide-react"], [
    "Create CultGatewayRouteIllustration using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-gateway-svg-illustration': ui(["framer-motion","lucide-react"], [
    "Create CultGatewaySvgIllustration using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-illustration-card-grid': ui(["framer-motion","lucide-react"], [
    "Create CultIllustrationCardGrid using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-illustration-cursor': ui(["framer-motion","lucide-react"], [
    "Create CultIllustrationCursor using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-illustration-comment-bubble': ui(["framer-motion","lucide-react"], [
    "Create CultIllustrationCommentBubble using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-illustration-fluid-rendering': ui(["framer-motion","lucide-react"], [
    "Create CultIllustrationFluidRendering using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-illustration-globe-vercel': ui(["framer-motion","lucide-react"], [
    "Create CultIllustrationGlobeVercel using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-illustration-graph': ui(["framer-motion","lucide-react"], [
    "Create CultIllustrationGraph using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-tabs-illustration-vercel': ui(["framer-motion","lucide-react"], [
    "Create CultTabsIllustrationVercel using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'cult-fluid-ai-workloads': ui(["framer-motion","lucide-react"], [
    "Create CultFluidAiWorkloads using monochrome neutral tokens (--bg, --surface, --border, --text-primary) and #007AFF single-blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings on all interactive elements.",
  ], "Renders cleanly in light and dark modes with zero off-palette hues and 0 ESLint errors."),
  'kokonut-command-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-halftone-background': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-shape-hero': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-carousel-cards': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-input-search': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-cradle-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-background-paths': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-dot-field': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-topo-background': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-drape-background': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-smooth-tab': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-liquid-slider': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-switch-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-tear-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-bell-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-v0-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-loading': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-spending-ring': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-extruded-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-scroll-index': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-plucked-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-dynamic-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-particle-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-profile-dropdown': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-loader': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-slide-text-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-lightbox-grid': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-stack-panel': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-page-flip': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-vision': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-sketch': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-3d-model': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-chat': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-reasoning': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-checkout': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-connect': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-order-status': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-upload': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-stacked-empty-state': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-platform-picker': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-post': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ai-composer': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-marker-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-ink-background': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-rain-glass-background': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-shadow-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-cart-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-card-field': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-stay-picker': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-location-picker': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-promise-toast': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-inline-alert': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-balloon-text': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-break-glass-button': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'kokonut-lenticular-card': ui(["framer-motion","lucide-react"], [
    "Use CSS custom properties (--bg, --surface, --sunken, --border, --text-primary, --component-accent) for monochrome + single blue accent.",
    "Respect useReducedMotion() and provide instant :focus-visible rings.",
    "Keep interactions self-contained with clean cleanup on unmount.",
  ], "Verify keyboard focus, reduced-motion fallback, and monochrome compliance."),
  'animata-alarm-clock': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-algolia-blue-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-algolia-white-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-animated-border-trail': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-animated-dock': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-animatedtimeline': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-announcement-ribbon': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-aperture-reveal': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-arrow-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-ascii-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-avatar-list': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-bar-chart': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-battery-level': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-battery': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-blur-out-up': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-blur-stack-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-bold-copy': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-bottom-up-letters': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-calendar-event': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-calendar-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-calorie-counter': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-card-comment': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-card-stack-profile': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-case-study-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-category-glyphs': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-category-skeleton': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-circular-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-clock-with-photo': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-code': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-collab-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-confirmation-message': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-cookie-banner': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-counter': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-crt-screen': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-cursor-tracker': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-cycle-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-cycling': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-delivery-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-diagonal-lines': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-direction-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-disclose-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-dither-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-dot': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-double-underline': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-duolingo': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-eight': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-eleven': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-email-feature-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-expandable': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-expense-tracker': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-external-link-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-fade-through': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-faq': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-fibonacci-lines': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-five': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-flight-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-flipping-cards': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-flower-menu': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-fluid-tabs': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-focus-blur-resolve': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-four': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-fund-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-get-started-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-gibberish-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-github-card-shiny': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-glass-bubble': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-glass-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-glowing-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-gooey-tabs': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-gradient': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-grid': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-halftone-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-hero-section': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-hero-section-text-hover': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-hover-interaction': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-icon-ripple': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-image-box-shadow': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-image-carousel': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-images-reveal': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-integration-pills': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-interactive-grid': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-jitter-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-jumping-text-instagram': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-kinetic-center-build': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-light-burst': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-line-by-line-slide': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-live-score': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-mask-reveal-up': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-mask-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-menu-animation': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-metis-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-micro-scale-fade': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-mirror-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-mobile-detail': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-modal': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-moving-gradient': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-music-stack-interaction': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-music-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-nav-tabs': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-nine': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-notes': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-notice-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-notification-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-notify-user-info': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-orbiting-items3-d': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-orbiting-items': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-per-character-rise': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-per-word-crossfade': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-photo-booth': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-pricing': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-product-features': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-profile': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-receipt': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-reminder': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-reminder-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-report': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-reveal-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-riso-print': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-roll-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-scale-down-fade': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-scatter-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-score-board': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-score-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-security-alert': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-seven': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shader-surface': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shape-shifter': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shared-axis-y': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shared-axis-z': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shattered-glass': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shift-tabs': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shimmer-sweep': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shining-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-shopping-list': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-short-slide-down': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-short-slide-right': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-sibling-focus-nav': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-six': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-skew-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-slack-intro': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-sleep-tracker': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-smear-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-soft-blur-in': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-speed-dial': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-split-reveal': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-split-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-spring-scale-in': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-stacked-sections': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-staggered-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-staggered-letter': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-storage-status': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-storage-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-study-timer': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-survey-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-swap-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-swap-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-team-clock': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-ten': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-text-animator': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-text-border-animation': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-text-explode-imessage': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-text-flip': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-three': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-tilted-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-tilted-cover': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-toggle-switch': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-top-down-letters': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-trailing-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-transaction-list': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-transition-list': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-underline-hover-text': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-vertical-tiles': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-vhs-tape': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-video-chat': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-vpn-widget': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-water-tracker': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-weather-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-web-hooks-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-weekly-progress': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-wide-card': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-work-button': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-zigzag': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'animata-zoom-image': ui(["framer-motion","lucide-react"], [
    "Adapted from codse/animata (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-orb-face': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ai-orb-face/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-bar-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/bar-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-field': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-field/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-flow': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-flow/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-hold-button': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-hold-button/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-progress': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-progress/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-splatter': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-splatter/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-blood-type': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/blood-type/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-bow-slider': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/bow-slider/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-caffeine-trace': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/caffeine-trace/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-card-swipe-deck': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/card-swipe-deck/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ceramic-tide': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ceramic-tide/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-certificate-stack': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/certificate-stack/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-chart-dither-pattern': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/chart-dither-pattern/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-chart-shader-reveal': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/chart-shader-reveal/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-choropleth-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/choropleth-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-chroma-blur-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/chroma-blur-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-chroma-vault': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/chroma-vault/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-cinder-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/cinder-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-cite-deck': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/cite-deck/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-clip-corners-button': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/clip-corners-button/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-cloth-drape': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/cloth-drape/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-colour-window': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/colour-window/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-combobox': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/combobox/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-composed-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/composed-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-contact-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/contact-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-contact-proof': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/contact-proof/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-content-skeleton': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/content-skeleton/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-contour-nav': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/contour-nav/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-corner-tabs': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/corner-tabs/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-count-badge': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/count-badge/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-country-picker': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/country-picker/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-crystal-lettering': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/crystal-lettering/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-crystal-loupe': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/crystal-loupe/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-current-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/current-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-cursor-follow': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/cursor-follow/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-cursor-image-trail': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/cursor-image-trail/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-depth-parallax-words': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/depth-parallax-words/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-digit-roll': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/digit-roll/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-dimension-frame': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/dimension-frame/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-dither-image': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/dither-image/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-dock-ledger': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/dock-ledger/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-dot-current': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/dot-current/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-dot-morph-button': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/dot-morph-button/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-download-fold': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/download-fold/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-drawing-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/drawing-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-drift-pool': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/drift-pool/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-dust-away': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/dust-away/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-echo-basin': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/echo-basin/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-echo-rings': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/echo-rings/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-element-flow': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/element-flow/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ember-coast': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ember-coast/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ember-wave': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ember-wave/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-emboss-surface': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/emboss-surface/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-funnel-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/funnel-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gantt-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gantt-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gauge': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gauge/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gel-type': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gel-type/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-github-stars-animation': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/github-stars-animation/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-glass-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/glass-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-glow-hover-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/glow-hover-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-glyph-bloom': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/glyph-bloom/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gooey-filter': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gooey-filter/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gooey-popover': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gooey-popover/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gravity-letters': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gravity-letters/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-gravity-stars': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/gravity-stars/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-grid-loader': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/grid-loader/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-halftone-upload': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/halftone-upload/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-heatmap-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/heatmap-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-helpful-pulse': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/helpful-pulse/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-hinged-photo': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/hinged-photo/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-hold-ring-button': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/hold-ring-button/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-holographic-foil': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/holographic-foil/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-hover-expand': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/hover-expand/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-hover-image-list': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/hover-image-list/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-image-generation-panel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/image-generation-panel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-image-metadata-preview': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/image-metadata-preview/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ink-filters': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ink-filters/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ink-invert-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ink-invert-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ink-studio': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ink-studio/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-inline-testimonials': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/inline-testimonials/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-interactive-image-selector': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/interactive-image-selector/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-interface-sounds': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/interface-sounds/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-invoice-pleat': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/invoice-pleat/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ion-tunnel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ion-tunnel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-iris-folds': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/iris-folds/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-jade-core': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/jade-core/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-job-listing-component': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/job-listing-component/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-kbd': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/kbd/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-kinetic-center-build': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/kinetic-center-build/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-kinetic-echo': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/kinetic-echo/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-kinetic-type-scroll': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/kinetic-type-scroll/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-lagoon-floor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/lagoon-floor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-latch-key': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/latch-key/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-lens-archive': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/lens-archive/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-lens-line': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/lens-line/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-lenticular-print': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/lenticular-print/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-letter-silt': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/letter-silt/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-line-by-line-slide': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/line-by-line-slide/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-line-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/line-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-linked-columns': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/linked-columns/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-liquid-cluster': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/liquid-cluster/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-liquid-grip': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/liquid-grip/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-liquid-metal': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/liquid-metal/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-live-line-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/live-line-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-loupe-caption': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/loupe-caption/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-lunar-transit': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/lunar-transit/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-mac-terminal': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/mac-terminal/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-magnetic-field': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/magnetic-field/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-mail-pocket': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/mail-pocket/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-marker-swipe': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/marker-swipe/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-mask-reveal-up': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/mask-reveal-up/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-meadow-type': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/meadow-type/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-measure-lens': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/measure-lens/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-mercury-knot': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/mercury-knot/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-micro-scale-fade': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/micro-scale-fade/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-mist-pines': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/mist-pines/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-mixing-rail': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/mixing-rail/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-morph-icon': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/morph-icon/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-morph-toggle': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/morph-toggle/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-motion-loader': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/motion-loader/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-motion-switch': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/motion-switch/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-music-toggle': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/music-toggle/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-notched-option': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/notched-option/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-number-flow': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/number-flow/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-orb': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/orb/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-orbit-type-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/orbit-type-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-orbital-image-wheel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/orbital-image-wheel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-orbital-prints': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/orbital-prints/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-organic-merge-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/organic-merge-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-otp-slots': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/otp-slots/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-page-preloader': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/page-preloader/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-paper-fan': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/paper-fan/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-paper-fans': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/paper-fans/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-paper-toss': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/paper-toss/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-parallax-layers': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/parallax-layers/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-parcel-stack': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/parcel-stack/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-particle-atlas': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/particle-atlas/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-particle-line': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/particle-line/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-peak-halo': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/peak-halo/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pearl-press': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pearl-press/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-peelable-sticker': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/peelable-sticker/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pendulum-badge': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pendulum-badge/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-per-character-rise': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/per-character-rise/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-per-word-crossfade': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/per-word-crossfade/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-perforated-pass': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/perforated-pass/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-perspective-text-3d': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/perspective-text-3d/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-phase-ledger': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/phase-ledger/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-photo-reflow': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/photo-reflow/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-photo-stack': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/photo-stack/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-phototab': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/phototab/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pie-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pie-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pin-gallery': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pin-gallery/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pinned-list': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pinned-list/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pixel-brush-canvas': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pixel-brush-canvas/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pixel-cascade': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pixel-cascade/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pixel-delta': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pixel-delta/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pixel-flow-field': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pixel-flow-field/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pixel-loupe': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pixel-loupe/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pocket-cards': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pocket-cards/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-polar-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/polar-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-porcelain-hills': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/porcelain-hills/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-power-off-slide': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/power-off-slide/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-preview-trail': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/preview-trail/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-price-flow': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/price-flow/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-print-drum': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/print-drum/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-print-stack': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/print-stack/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-prism-beam': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/prism-beam/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-prism-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/prism-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-prism-index': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/prism-index/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-prism-mosaic': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/prism-mosaic/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-prism-reel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/prism-reel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-prism-sweep-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/prism-sweep-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-product-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/product-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-profit-loss-line': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/profit-loss-line/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-proof-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/proof-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-pulse-seed': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/pulse-seed/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-radar-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/radar-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-radar-terrain': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/radar-terrain/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-radial-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/radial-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-radial-circles-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/radial-circles-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-rail-drawer': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/rail-drawer/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-rain-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/rain-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ransom-note': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ransom-note/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-raster-swell': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/raster-swell/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ratio-frame': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ratio-frame/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-reaction-picker': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/reaction-picker/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-receipt-lift': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/receipt-lift/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-reed-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/reed-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-refracted-compare': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/refracted-compare/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-refraction-controls': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/refraction-controls/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-relay-code': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/relay-code/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-responsive-combobox': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/responsive-combobox/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-reveal-text': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/reveal-text/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-reviews-carousel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/reviews-carousel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-rich-popover': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/rich-popover/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-rime-pane': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/rime-pane/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ripple-mark': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ripple-mark/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ripple-mesh': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ripple-mesh/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-rocker-switch': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/rocker-switch/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-rolling-text': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/rolling-text/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-route-matrix': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/route-matrix/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-sankey-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/sankey-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scale-down-fade': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scale-down-fade/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scatter-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scatter-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scramble-hover': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scramble-hover/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scroll-image-reveal': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scroll-image-reveal/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scroll-progress': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scroll-progress/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scroll-reveal-paragraph': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scroll-reveal-paragraph/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scrollable-card-stack': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scrollable-card-stack/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scrub-value': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scrub-value/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-scrubber': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/scrubber/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-sdf-blob-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/sdf-blob-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-sdf-circle-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/sdf-circle-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-seat-sightline': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/seat-sightline/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-sector-scan': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/sector-scan/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-circle-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-circle-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-luma-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-luma-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-noise-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-noise-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-planetary-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-planetary-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-push-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-push-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-stripes-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-stripes-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-wipe-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-wipe-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-reveal-zoom-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-reveal-zoom-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shader-tint': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shader-tint/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shared-axis-x': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shared-axis-x/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shared-axis-y': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shared-axis-y/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shared-axis-z': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shared-axis-z/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shimmer-sweep': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shimmer-sweep/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shine-text': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shine-text/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-short-slide-down': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/short-slide-down/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-short-slide-right': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/short-slide-right/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-shutter-print': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/shutter-print/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-signal-dunes': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/signal-dunes/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-signal-wires': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/signal-wires/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-silk-loom': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/silk-loom/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-siri-orb': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/siri-orb/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-slide-vault': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/slide-vault/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-smooth-button': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/smooth-button/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-social-hover-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/social-hover-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-social-selector': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/social-selector/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-soft-blur-in': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/soft-blur-in/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-soft-dock': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/soft-dock/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-solar-blinds': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/solar-blinds/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-sparkline': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/sparkline/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-spectral-pass': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/spectral-pass/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-spectrum-link': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/spectrum-link/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-spin-bloom': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/spin-bloom/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-spring-scale-in': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/spring-scale-in/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-squircle': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/squircle/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-stagger-from-center': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/stagger-from-center/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-stagger-from-edges': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/stagger-from-edges/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-step-layers': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/step-layers/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-stream-funnel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/stream-funnel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-stretch-stepper': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/stretch-stepper/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-studio-dial': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/studio-dial/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-sunburst-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/sunburst-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-survey-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/survey-cursor/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-svg-clip-mask': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/svg-clip-mask/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-svg-draw-on-scroll': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/svg-draw-on-scroll/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-swap-panel': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/swap-panel/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-switchboard-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/switchboard-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-tab-folders': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/tab-folders/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-theme-toggle': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/theme-toggle/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-thermal-print': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/thermal-print/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-ticker-drop': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/ticker-drop/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-tidal-gauge': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/tidal-gauge/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-time-machine-stack': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/time-machine-stack/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-top-down-letters': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/top-down-letters/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-tracking-stub': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/tracking-stub/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-transfer-dial': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/transfer-dial/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-type-scanner': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/type-scanner/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-typewriter-text': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/typewriter-text/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-undo-row': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/undo-row/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-unlock-face-id': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/unlock-face-id/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-user-account-avatar': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/user-account-avatar/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-vector-editor-toolbar': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/vector-editor-toolbar/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-velocity-prints': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/velocity-prints/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-velvet-orbit': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/velvet-orbit/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-video-ambient': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/video-ambient/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-voucher-drift': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/voucher-drift/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-wallet-card': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/wallet-card/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-warped-circle-transition': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/warped-circle-transition/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-waterfall-chart': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/waterfall-chart/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-wave-shift': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/wave-shift/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-wave-text': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/wave-text/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-week-rail': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/week-rail/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-width-switch': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/width-switch/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-window-light': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/window-light/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-word-relay': ui(["framer-motion","lucide-react"], [
    "Adapted verbatim from packages/smoothui/components/word-relay/ in educlopez/smoothui (MIT).",
    "Map motion/react imports to framer-motion and style surfaces with Flawik neutral tokens and --component-accent.",
  ], "Respect prefers-reduced-motion and maintain crisp :focus-visible outlines on interactive controls."),
  'smooth-action-lift': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-agent-avatar': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-artifact': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-branch': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-citation': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-conversation': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-core': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-diff': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-loader': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-message': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-prompt-input': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-reasoning': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-response': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ai-tool-call': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-allocation-halo': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-alloy-surface': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-anatomy-deck': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-animated-file-upload': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-apple-invites': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-apricot-veil': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-arcade-pixel': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ascii-render': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-ascii-wake': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-attachment-fill': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-aurora-curtain': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-auth-form': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-blur-out-up': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-bokeh-flight': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-book': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-bottom-up-letters': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-breakpoint-indicator': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-button-copy': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-emoji-reaction': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-empty': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-expandable-cards': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-expandable-navbar': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-exposure-slider': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-facet-drift': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-fade-through': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-fanned-prints': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-favicon-search': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-field-passport': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-field': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-field-trace': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-figma-comment': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-filament-timer': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-flex-reel': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-floating-navbar': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-float-input': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-flow-chart': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-flow-hint': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-fluid-hover-highlight': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-focus-blur-resolve': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-focus-cursor': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-focus-image': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-folder-cascade': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-folder-reveal': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-folding-atlas': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'smooth-fold-tunnel': ui(["framer-motion","lucide-react"], [
    "Adapted from educlopez/smoothui (MIT) with standalone React 19, Framer Motion, and Lucide icons.",
    "Uses Flawik semantic neutral tokens, --component-accent, and prefers-reduced-motion support.",
  ], "Respect prefers-reduced-motion and preserve crisp :focus-visible outlines."),
  'cult-glow-button': ui([], [
    "Adapted from Cult UI (MIT) as a standalone animated interactive UI component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'cult-type-animate': ui([], [
    "Adapted from Cult UI (MIT) as a standalone animated interactive UI component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-accordion-gallery': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-activity-ribbon': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-agent-gate': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-agent-relay': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-animated-list': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-ascii-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-bell-toggle': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-border-glow': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-branched-menu': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-carousel': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-circular-carousel': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-click-spark': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-counter': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-count-up': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-cursor-grid': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-depth-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-echo-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-electric-border': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-fold-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-glare-hover': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-glitch-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-gradient-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-gradual-blur': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-halftone-reveal': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-image-trail': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-magnet': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-masked-heading': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-neon-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-noise': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-particle-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-pin-cluster': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-pixel-swap': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-prompt-bar': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-pulse-heart': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-refine-frame': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-rewrite-diff': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-scroll-expand': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-crystalized-ball': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-dither-veil': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-elastic-mesh': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-electric-logo': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-ghost-cursor': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-glow-cursor': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-neon-logo': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-orbit-images': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-ripple-distortion': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-sticker-peel': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-swarm-cursor': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-scroll-float': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-scroll-reveal': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-scroll-velocity': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-shiny-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-split-flap-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-stroke-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-tech-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-text-loop': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-true-focus': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-warp-text': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'rb-strands': ui([], [
    "Adapted from React Bits (MIT) as a standalone animated React component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-accordion': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-alert': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-alert-dialog': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-autocomplete': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-avatar': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-avatar-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-badge': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-breadcrumbs': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-button': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-button-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-calendar': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-calendar-year-picker': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-card': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-checkbox': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-checkbox-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-chip': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-close-button': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-area': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-field': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-input-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-picker': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-slider': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-swatch': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-color-swatch-picker': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-combo-box': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-date-field': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-date-input-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-date-picker': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-date-range-picker': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-description': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-disclosure': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-disclosure-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-drawer': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-dropdown': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-empty-state': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-error-message': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-field-error': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-fieldset': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-form': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-header': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-input': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-input-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-input-otp': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-kbd': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-label': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-link': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-list-box': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-list-box-item': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-list-box-section': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-menu': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-menu-item': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-menu-section': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-meter': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-modal': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-number-field': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-pagination': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-popover': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-progress-bar': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-progress-circle': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-radio': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-radio-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-range-calendar': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-scroll-shadow': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-search-field': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-select': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-separator': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-sheet': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-skeleton': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-slider': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-spinner': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-surface': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-switch': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-switch-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-table': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-tabs': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-tag': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-tag-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-textarea': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-text-field': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-time-field': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-toast': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-toggle-button': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-toggle-button-group': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-toolbar': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-tooltip': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'heroui-typography': ui([], [
    "Adapted from HeroUI v3 (Apache-2.0) as a standalone accessible application component in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-accordion': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-alert-dialog': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-alert': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-aspect-ratio': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-attachment': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-avatar': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-badge': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-breadcrumb': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-bubble': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-button-group': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-button': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-calendar': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-card': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-carousel': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-chart': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-checkbox': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-collapsible': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-combobox': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-command': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-context-menu': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-dialog': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-direction': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-drawer': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-dropdown-menu': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-empty': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-field': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-form': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-hover-card': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-input-group': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-input-otp': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-input': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-item': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-kbd': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-label': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-marker': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-menubar': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-message-scroller': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-message': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-native-select': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-navigation-menu': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-pagination': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-popover': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-progress': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-radio-group': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-resizable': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-scroll-area': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-select': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-separator': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-sheet': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-sidebar': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-skeleton': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-slider': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-sonner': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-spinner': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-switch': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-table': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-tabs': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-textarea': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-toggle-group': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-toggle': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'shadcn-tooltip': ui([], [
    "Adapted from shadcn/ui (MIT) as a standalone accessible UI primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-accordion': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-avatar': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-badge': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-button': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-calendar': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-card': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-checkbox': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-combobox': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-command': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-dialog': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-drawer': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-empty': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-field': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-group': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-input': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-kbd': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-pagination': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-popover': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-progress': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-segmented-control': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-select': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-skeleton': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-slider': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-spinner': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-switch': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-table': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-tabs': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-textarea': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-toast': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-toggle': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
  'coss-tooltip': ui([], [
    "Adapted from coss ui (MIT) as a standalone dense Base UI-inspired primitive in React 19 with Flawik semantic neutral tokens and --component-accent.",
    "Preserves ARIA roles, keyboard navigation, and crisp :focus-visible outlines without transition: all.",
  ], "Respect prefers-reduced-motion and keep all colours sourced from monochrome tokens plus --component-accent."),
};

export const getComponentRecipe = (slug) => componentRecipes[slug] || null;
