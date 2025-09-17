import React from "react";

const MouseEffects = ({ mousePosition, mouseTrail, isDarkMode }) => (
  <>
    {/* Enhanced Mouse Trail */}
    {mouseTrail.map((point, index) => (
      <div
        key={point.id}
        className="fixed pointer-events-none z-50 cursor-none"
        style={{
          left: point.x - 2,
          top: point.y - 2,
          width: "4px",
          height: "4px",
        }}
      >
        <div
          className={`w-full h-full rounded-full transition-all duration-700 ease-out ${
            isDarkMode ? "bg-red-400" : "bg-red-500"
          }`}
          style={{
            opacity: isDarkMode
              ? ((index + 1) / mouseTrail.length) * 0.9
              : ((index + 1) / mouseTrail.length) * 0.8,
            transform: `scale(${(index + 1) / mouseTrail.length})`,
            boxShadow: isDarkMode
              ? `0 0 ${8 * ((index + 1) / mouseTrail.length)}px rgba(248, 113, 113, ${0.8 * ((index + 1) / mouseTrail.length)})`
              : `0 0 ${10 * ((index + 1) / mouseTrail.length)}px rgba(239, 68, 68, ${0.7 * ((index + 1) / mouseTrail.length)})`,
          }}
        />
      </div>
    ))}

    {/* Primary Glow - Larger and Brighter */}
    <div
      className="fixed pointer-events-none z-40"
      style={{
        left: mousePosition.x - 120,
        top: mousePosition.y - 120,
        width: "240px",
        height: "240px",
      }}
    >
      <div
        className="w-full h-full rounded-full blur-3xl animate-pulse"
        style={{
          background: isDarkMode
            ? `radial-gradient(circle, rgba(248, 113, 113, 0.4) 0%, rgba(248, 113, 113, 0.2) 30%, rgba(220, 38, 38, 0.1) 50%, transparent 70%)`
            : `radial-gradient(circle, rgba(239, 68, 68, 0.7) 0%, rgba(239, 68, 68, 0.4) 30%, rgba(220, 38, 38, 0.2) 50%, transparent 70%)`,
          animationDuration: "2s",
          opacity: isDarkMode ? 1 : 0.7,
        }}
      />
    </div>

    {/* Secondary Glow - More Intense */}
    <div
      className="fixed pointer-events-none z-39"
      style={{
        left: mousePosition.x - 60,
        top: mousePosition.y - 60,
        width: "120px",
        height: "120px",
      }}
    >
      <div
        className="w-full h-full rounded-full blur-2xl"
        style={{
          background: isDarkMode
            ? `radial-gradient(circle, rgba(248, 113, 113, 0.6) 0%, rgba(248, 113, 113, 0.3) 40%, rgba(220, 38, 38, 0.1) 60%, transparent 80%)`
            : `radial-gradient(circle, rgba(239, 68, 68, 0.6) 0%, rgba(239, 68, 68, 0.3) 40%, rgba(220, 38, 38, 0.1) 60%, transparent 80%)`,
          opacity: isDarkMode ? 1 : 0.7,
        }}
      />
    </div>

    {/* Inner Core Glow - New Layer */}
    <div
      className="fixed pointer-events-none z-38"
      style={{
        left: mousePosition.x - 25,
        top: mousePosition.y - 25,
        width: "50px",
        height: "50px",
      }}
    >
      <div
        className="w-full h-full rounded-full blur-xl animate-pulse"
        style={{
          background: isDarkMode
            ? `radial-gradient(circle, rgba(248, 113, 113, 0.8) 0%, rgba(248, 113, 113, 0.4) 50%, transparent 70%)`
            : `radial-gradient(circle, rgba(239, 68, 68, 0.8) 0%, rgba(239, 68, 68, 0.4) 50%, transparent 70%)`,
          animationDuration: "1.5s",
          opacity: isDarkMode ? 1 : 0.8,
        }}
      />
    </div>

    {/* Sparkle Effect - New Addition */}
    <div
      className="fixed pointer-events-none z-47"
      style={{
        left: mousePosition.x - 8,
        top: mousePosition.y - 8,
        width: "16px",
        height: "16px",
      }}
    >
      <div
        className={`w-full h-full rounded-full animate-ping ${
          isDarkMode ? "bg-red-300" : "bg-red-500"
        }`}
        style={{
          animationDuration: "2s",
          opacity: isDarkMode ? 0.3 : 0.5,
        }}
      />
    </div>

    {/* Outer Ring Effect - New Addition */}
    <div
      className="fixed pointer-events-none z-46 mix-blend-screen"
      style={{
        left: mousePosition.x - 12,
        top: mousePosition.y - 12,
        width: "24px",
        height: "24px",
      }}
    >
      <div
        className={`w-full h-full rounded-full border animate-spin ${
          isDarkMode
            ? "border-red-300/20 border-t-red-400/60"
            : "border-red-500/30 border-t-red-600/70"
        }`}
        style={{
          animationDuration: "3s",
          borderWidth: "1px",
          opacity: isDarkMode ? 1 : 0.7,
        }}
      />
    </div>
  </>
);

export default MouseEffects; 