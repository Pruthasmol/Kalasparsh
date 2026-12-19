"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroCinematic from "./HeroCinematic";
import AboutSection from "./AboutSection";
import EventsSection from "./EventsSection";
import GallerySection from "./GallerySection";
import TeamSection from "./TeamSection";
import SubmitArtSection from "./SubmitArtSection";
import ArtistMonthSection from "./ArtistMonthSection";
import RegistrationSection from "./RegistrationSection";
import Footer from "./Footer";

export default function KalasparshExperience() {
  const [introComplete, setIntroComplete] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState("");

  return (
    <div className="min-h-screen bg-warmwhite text-ink">
      <Navbar introComplete={introComplete} />
      <main>
        <HeroCinematic onIntroStateChange={setIntroComplete} />
        <AboutSection />
        <EventsSection onSelectEventForRegistration={setSelectedEventId} />
        <GallerySection />
        <TeamSection />
        <SubmitArtSection />
        <ArtistMonthSection />
        <RegistrationSection selectedEventId={selectedEventId} />
      </main>
      <Footer />
    </div>
  );
}
