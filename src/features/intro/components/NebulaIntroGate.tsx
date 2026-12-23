"use client";

import { useState, type ReactNode } from "react";
import { NebulaIntro, type NebulaIntroProps } from "./NebulaIntro";

interface NebulaIntroGateProps extends Omit<NebulaIntroProps, "onComplete"> {
  children: ReactNode;
}

export function NebulaIntroGate({ children, ...introProps }: NebulaIntroGateProps) {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {!introDone ? (
        <NebulaIntro {...introProps} onComplete={() => setIntroDone(true)} />
      ) : null}

      <div
        aria-hidden={!introDone}
        className={`transition-opacity duration-700 ease-out motion-reduce:transition-none ${introDone ? "opacity-100" : "opacity-0"
          }`}
      >
        {children}
      </div>
    </>
  );
}
