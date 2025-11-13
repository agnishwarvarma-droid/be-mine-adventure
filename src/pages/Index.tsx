import { useEffect } from "react";
import Game from "@/components/Game";
import backgroundMusic from "@/assets/background-music.mp3";

const Index = () => {
  useEffect(() => {
    const audio = new Audio(backgroundMusic);
    audio.loop = true;
    audio.volume = 0.3;
    audio.play().catch(error => {
      // Autoplay might be blocked by browser, user interaction will enable it
      console.log("Autoplay prevented:", error);
    });

    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return <Game />;
};

export default Index;
