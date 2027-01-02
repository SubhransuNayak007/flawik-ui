import React from "react";
"use client";
import GitHubStarsAnimation from "./smooth/github-stars-animation";
function GitHubStarsAnimationDemo() {
  return <GitHubStarsAnimation
    maxAvatars={5}
    owner="educlopez"
    repo="smoothui"
    showAvatars
  />;
}
export {
  GitHubStarsAnimationDemo as default
};
