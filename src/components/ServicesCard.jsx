// src/components/ServicesCard.jsx
import React from "react";

export default function ServicesCard({
  variant = "light",
   // "light" | "green" | "dark"
  title,
  illustration // either imported (module) or string path ("/assets/...")
}) {
  const base =
    "p-6 rounded-[28px] card-border flex items-center justify-between overflow-hidden";

  const variants = {
    light: "bg-positivusLight text-positivusDark",
    green: "bg-positivusGreen text-positivusDark",
    dark: "bg-positivusDark text-white",
  };

  // allow illustration to be a module (import) or a string
  const imgSrc =
    typeof illustration === "string" && illustration.startsWith("/")
      ? illustration // public path like "/assets/xxx.svg"
      : illustration; // imported module (will be resolved by bundler) or undefined

  return (
    <article className={`${base} ${variants[variant] || variants.light}`}>
      <div className="max-w-[60%]">
        <div className="inline-block px-3 py-1 rounded-md bg-white/95 text-sm font-semibold shadow-sm mb-4">
          {/* small label — optional */}
          <span className={variant === "dark" ? "text-white" : "text-positivusDark"}>
            {title}
          </span>
        </div>

        <h3 className="font-semibold text-lg leading-tight">{title}</h3>

        <div className="mt-4 text-xs opacity-80">Learn more →</div>
      </div>

      <div className="flex-shrink-0 ml-4 w-28 h-28 flex items-center justify-center">
        {imgSrc ? (
          <img
            src={imgSrc}
            alt={title}
            className="w-full h-full object-contain"
            onError={(e) => {
              // show a small placeholder if image fails
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-neutral-200 flex items-center justify-center text-sm">⤴</div>
        )}
      </div>
    </article>
  );
}
