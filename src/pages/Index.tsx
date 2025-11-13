import { useEffect, useState } from "react";
import Game from "@/components/Game";
import backgroundMusic from "@/assets/background-music.mp3";

const Index = () => {
  const [audio] = useState(() => {
    const audioInstance = new Audio(backgroundMusic);
    audioInstance.loop = true;
    audioInstance.volume = 0.3;
    return audioInstance;
  });

  useEffect(() => {
    const playAudio = () => {
      audio.play().catch(error => {
        console.log("Audio play failed:", error);
      });
      // Remove listeners after first interaction
      document.removeEventListener("click", playAudio);
      document.removeEventListener("keydown", playAudio);
      document.removeEventListener("touchstart", playAudio);
    };

    // Try autoplay first
    audio.play().catch(() => {
      // If autoplay fails, wait for user interaction
      document.addEventListener("click", playAudio);
      document.addEventListener("keydown", playAudio);
      document.addEventListener("touchstart", playAudio);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
      document.removeEventListener("click", playAudio);
      document.removeEventListener("keydown", playAudio);
      document.removeEventListener("touchstart", playAudio);
    };
  }, [audio]);

  return <Game />;
};

export default Index;
