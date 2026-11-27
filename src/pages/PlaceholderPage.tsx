import { useLocation } from "react-router-dom";

export function PlaceholderPage() {
  const location = useLocation();
  const section = location.pathname.replace("/", "").replaceAll("-", " ") || "Operations";
  return <div className="placeholder-page"><span className="eyebrow">GHOST OPS / MODULE</span><h1>{section.toUpperCase()}</h1><p>This module is scaffolded and ready for the next development phase.</p></div>;
}