import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

const FinalReveal = () => {
  const [answered, setAnswered] = useState(false);

  const handleYes = () => {
    setAnswered(true);
    // Trigger confetti
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ["#F472B6", "#EC4899", "#DB2777", "#FECDD3"],
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ["#F472B6", "#EC4899", "#DB2777", "#FECDD3"],
      });
    }, 250);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-soft via-background to-accent flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center space-y-8 animate-[fade-in_0.5s_ease-out,scale-in_0.3s_ease-out]">
        {/* BE MINE Letters */}
        <div className="flex justify-center gap-2 sm:gap-4 mb-8 flex-wrap">
          {["B", "E", " ", "M", "I", "N", "E"].map((letter, idx) => (
            <div
              key={idx}
              className={`${
                letter === " " ? "w-4" : "w-14 h-14 sm:w-20 sm:h-20"
              } ${
                letter !== " "
                  ? "bg-primary text-primary-foreground rounded-2xl flex items-center justify-center font-bold text-3xl sm:text-5xl shadow-[var(--shadow-glow)] animate-[scale-in_0.3s_ease-out,bounce_1s_ease-in-out_infinite,pulse_2s_ease-in-out_infinite] border-4 border-white"
                  : ""
              }`}
              style={{
                animationDelay: `${idx * 0.1}s`,
              }}
            >
              {letter !== " " && letter}
            </div>
          ))}
        </div>

        {/* Message */}
        <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-6 sm:p-10 border-4 border-primary/20 shadow-[var(--shadow-soft)] animate-[scale-in_0.4s_ease-out]">
          <div className="flex justify-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-primary animate-[pulse_1.5s_ease-in-out_infinite,spin_3s_linear_infinite]" />
            <Heart className="w-8 h-8 text-love-red fill-love-red animate-[pulse_1.5s_ease-in-out_infinite]" />
            <Sparkles className="w-6 h-6 text-primary animate-[pulse_1.5s_ease-in-out_infinite,spin_3s_linear_infinite]" />
          </div>
          <p className="text-lg sm:text-2xl text-foreground leading-relaxed mb-6">
            i've loved you for more than half my life, and i'll love you for so much more.
          </p>
          <div className="text-love-red font-bold text-3xl sm:text-4xl bg-love-red/10 px-6 py-3 rounded-lg border-2 border-love-red inline-block animate-[bounce_1s_ease-in-out_infinite]">
            BE MINE
          </div>
        </div>

        {/* Buttons */}
        {!answered ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in pt-4">
            <Button
              onClick={handleYes}
              size="lg"
              className="w-full sm:w-48 text-xl py-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[var(--shadow-glow)] hover:scale-110 transition-all animate-pulse border-4 border-white"
            >
              <Heart className="mr-2 fill-current" /> Yes! 💕
            </Button>
            <Button
              onClick={() => alert("There's no way I'm accepting that answer! Try again! 😤")}
              size="lg"
              variant="outline"
              className="w-full sm:w-48 text-xl py-8 border-4 border-primary text-foreground hover:bg-secondary transition-all hover:scale-110"
            >
              No
            </Button>
          </div>
        ) : (
          <div className="animate-[scale-in_0.3s_ease-out,bounce_0.6s_ease-out] space-y-4 pt-4">
            <div className="text-4xl sm:text-6xl animate-[pulse_1.5s_ease-in-out_infinite]">💖✨💖</div>
            <p className="text-2xl sm:text-3xl font-bold text-primary animate-[bounce_1s_ease-in-out_infinite]">
              She said YES! 🎉
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FinalReveal;
