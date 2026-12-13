"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import LightsOut from "@/components/LightsOut";
import Hud from "@/components/Hud";
import Hero from "@/components/Hero";
import DriverCard from "@/components/DriverCard";
import Tyres from "@/components/Tyres";
import Track from "@/components/Track";
import Cockpit from "@/components/Cockpit";
import Garage from "@/components/Garage";
import Finale from "@/components/Finale";

export default function Page() {
  const [started, setStarted] = useState(false);
  return (
    <SmoothScroll>
      <a className="skip-link" href="#driver">
        Skip to content
      </a>
      <LightsOut onStart={() => setStarted(true)} />
      <Hud />
      <main>
        <Hero started={started} />
        <DriverCard />
        <Tyres />
        <Track />
        <Cockpit />
        <Garage />
        <Finale />
      </main>
    </SmoothScroll>
  );
}
