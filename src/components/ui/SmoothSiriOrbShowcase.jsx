import React from "react";
"use client";
import {
  useSimulatedAmplitude
} from "./smooth/ai-core";
import SiriOrb from "./smooth/siri-orb";
const StateScene = ({ state }) => {
  const amplitude = useSimulatedAmplitude(state);
  return <div className="flex items-center justify-center p-8">
      <SiriOrb amplitude={amplitude} size="120px" state={state} />
      <span className="sr-only" role="status">
        Assistant: {state}
      </span>
    </div>;
};
const IdleDemo = () => <StateScene state="idle" />;
const ListeningDemo = () => <StateScene state="listening" />;
const ThinkingDemo = () => <StateScene state="thinking" />;
const StreamingDemo = () => <StateScene state="streaming" />;
const DoneDemo = () => <StateScene state="done" />;
const ErrorDemo = () => <StateScene state="error" />;
const demoScenes = {
  Done: DoneDemo,
  Error: ErrorDemo,
  Features: IdleDemo,
  Idle: IdleDemo,
  Listening: ListeningDemo,
  Streaming: StreamingDemo,
  Thinking: ThinkingDemo
};
function SiriOrbDemo() {
  return <IdleDemo />;
}
export {
  SiriOrbDemo as default,
  demoScenes
};
