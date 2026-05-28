import { useEffect, useState } from "react";

export function Splash() {
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHidden(true), 2600);
    return () => clearTimeout(t);
  }, []);
  if (hidden) return null;
  return (
    <div className="splash fixed inset-0 z-[100] flex flex-col items-center justify-center bg-foreground text-background">
      <img 
        src="/assets/logo-removebg-preview.png" 
        alt="Ahì Tché" 
        className="h-32 w-auto animate-pulse"
      />
      <p className="mt-3 text-sm uppercase tracking-[0.3em] text-background/60">
        Marketplace du Bénin
      </p>
    </div>
  );
}
