// Types for the .jsx file beside this one, so it imports cleanly into a
// strict TypeScript project. Keep in step with that file's props.
import type { JSX } from "react";

export interface PixelSnowProps {
  color?: string;
  density?: number;
  speed?: number;
  wind?: number;
  interactive?: boolean;
  settle?: boolean;
  className?: string;
}

export default function PixelSnow(props: PixelSnowProps): JSX.Element;
