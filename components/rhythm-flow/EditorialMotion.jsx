"use client";

import { useRef } from "react";
import { useEditorialMotion } from "./motion";

export default function EditorialMotion({ children, lang }) {
  const scope = useRef(null);
  useEditorialMotion(scope);
  return <div className="rhythm-site" ref={scope} lang={lang === "pt" ? "pt-BR" : "en"}>{children}</div>;
}
