"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
import { relationshipConfig } from "@/config/relationship";
import { InteractionProvider } from "./InteractionEffects";
import ProgressIndicator from "./ProgressIndicator";
import Navigation from "./Navigation";
import MusicPlayer from "./MusicPlayer";
import SecretStars from "./SecretStars";
import PasswordGate from "./PasswordGate";
import HeroSection from "./HeroSection";
import StoryTimeline from "./StoryTimeline";
import DateCountdown from "./DateCountdown";
import StarConstellation from "./StarConstellation";
import BoyfriendDepartment from "./BoyfriendDepartment";
import BucketList from "./BucketList";
import FinalLetter from "./FinalLetter";
import FireworksScene from "./FireworksScene";

export default function UniverseClient() {
  const [unlocked, setUnlocked] = useState(
    !relationshipConfig.passwordGate.enabled
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <InteractionProvider>
        {!unlocked ? (
          <PasswordGate onUnlock={() => setUnlocked(true)} />
        ) : (
          <main className="relative min-h-screen w-full overflow-x-clip">
            <ProgressIndicator />
            <Navigation />
            <SecretStars />
            <MusicPlayer />

            {/* Section 1: Welcome */}
            <HeroSection onEnter={() => scrollToSection("story")} />

            {/* Section 2: Our Little Story */}
            <StoryTimeline />

            {/* Special Countdown: Jan 2nd Date at 11:00 AM */}
            <DateCountdown />

            {/* Section 3: Reasons I Want You in My 2027 */}
            <StarConstellation />

            {/* Section 4: The Boyfriend Nonsense Department */}
            <BoyfriendDepartment />

            {/* Section 5: Our 2027 Bucket List */}
            <BucketList />

            {/* Section 6: The Final Love Letter */}
            <FinalLetter />

            {/* Finale: Fireworks & New Year Celebration */}
            <FireworksScene onReplay={() => scrollToSection("welcome")} />
          </main>
        )}
      </InteractionProvider>
    </MotionConfig>
  );
}
