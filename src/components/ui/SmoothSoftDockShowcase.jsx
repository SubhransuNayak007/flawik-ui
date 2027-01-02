import React from "react";
import SoftDock from "./smooth/soft-dock";
import { House, LayoutGrid, Mail, UserRound } from "lucide-react";
const items = [
  { icon: <House />, id: "home", text: "Home" },
  { icon: <LayoutGrid />, id: "work", text: "Work" },
  { icon: <UserRound />, id: "about", text: "About" },
  { icon: <Mail />, id: "contact", text: "Contact" }
];
function SoftDockDemo() {
  return <SoftDock items={items} />;
}
export {
  SoftDockDemo as default
};
