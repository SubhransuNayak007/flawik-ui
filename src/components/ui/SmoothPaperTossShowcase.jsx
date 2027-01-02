import React from "react";
"use client";
import { useInterfaceSound } from "./smooth/interface-sounds";
import PaperToss from "./smooth/paper-toss";
function PaperTossDemo() {
  const play = useInterfaceSound();
  return <PaperToss fileName="Alpine study.png" onDiscard={() => play("drop")} />;
}
export {
  PaperTossDemo as default
};
