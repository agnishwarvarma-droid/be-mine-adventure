import { useState, useEffect, useCallback } from "react";
import { Heart } from "lucide-react";
import Quiz from "./Quiz";
import FinalReveal from "./FinalReveal";
import LetterQuiz from "./LetterQuiz";
import herPhoto from "@/assets/her-photo.jpg";

type Position = { x: number; y: number };
type GameState = "playing" | "quiz" | "reveal" | "letterQuizM" | "letterQuizB";

const GRID_SIZE = 40;
const CELL_SIZE = 60;
const MAP_WIDTH = 10;
const MAP_HEIGHT = 8;

const Game = () => {
  const [playerPos, setPlayerPos] = useState<Position>({ x: 1, y: 1 });
  const [collectedLetters, setCollectedLetters] = useState<Set<string>>(new Set());
  const [gameState, setGameState] = useState<GameState>("playing");
  const [showWrongAnswer, setShowWrongAnswer] = useState(false);
  const [touchStart, setTouchStart] = useState<Position | null>(null);
  const [unlockedLetters, setUnlockedLetters] = useState<Set<string>>(new Set());

  const letters = [
    { id: "B", x: 3, y: 2 },
    { id: "E", x: 7, y: 1 },
    { id: "M", x: 2, y: 5 },
    { id: "I", x: 8, y: 6 },
    { id: "N", x: 5, y: 4 },
    { id: "E2", x: 8, y: 3 }, // Final letter behind gate
  ];

  const gate = { x: 8, y: 3 };

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (gameState !== "playing") return;

      const key = e.key.toLowerCase();
      let newX = playerPos.x;
      let newY = playerPos.y;

      if (key === "arrowup" || key === "w") newY = Math.max(0, playerPos.y - 1);
      if (key === "arrowdown" || key === "s") newY = Math.min(MAP_HEIGHT - 1, playerPos.y + 1);
      if (key === "arrowleft" || key === "a") newX = Math.max(0, playerPos.x - 1);
      if (key === "arrowright" || key === "d") newX = Math.min(MAP_WIDTH - 1, playerPos.x + 1);

      setPlayerPos({ x: newX, y: newY });

      // Check letter collection
      letters.forEach((letter) => {
        if (newX === letter.x && newY === letter.y && letter.id !== "E2") {
          if (letter.id === "M" && !unlockedLetters.has("M")) {
            setGameState("letterQuizM");
          } else if (letter.id === "B" && !unlockedLetters.has("B")) {
            setGameState("letterQuizB");
          } else if (unlockedLetters.has(letter.id) || (letter.id !== "M" && letter.id !== "B")) {
            setCollectedLetters((prev) => new Set(prev).add(letter.id));
          }
        }
      });

      // Check gate interaction
      if (newX === gate.x && newY === gate.y && collectedLetters.size === 5) {
        setGameState("quiz");
      }
    },
    [playerPos, gameState, collectedLetters]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    setTouchStart({ x: touch.clientX, y: touch.clientY });
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart || gameState !== "playing") return;

    const touch = e.changedTouches[0];
    const deltaX = touch.clientX - touchStart.x;
    const deltaY = touch.clientY - touchStart.y;
    const minSwipeDistance = 30;

    let newX = playerPos.x;
    let newY = playerPos.y;

    if (Math.abs(deltaX) > Math.abs(deltaY)) {
      // Horizontal swipe
      if (Math.abs(deltaX) > minSwipeDistance) {
        if (deltaX > 0) {
          newX = Math.min(MAP_WIDTH - 1, playerPos.x + 1);
        } else {
          newX = Math.max(0, playerPos.x - 1);
        }
      }
    } else {
      // Vertical swipe
      if (Math.abs(deltaY) > minSwipeDistance) {
        if (deltaY > 0) {
          newY = Math.min(MAP_HEIGHT - 1, playerPos.y + 1);
        } else {
          newY = Math.max(0, playerPos.y - 1);
        }
      }
    }

    setPlayerPos({ x: newX, y: newY });

    // Check letter collection
    letters.forEach((letter) => {
      if (newX === letter.x && newY === letter.y && letter.id !== "E2") {
        if (letter.id === "M" && !unlockedLetters.has("M")) {
          setGameState("letterQuizM");
        } else if (letter.id === "B" && !unlockedLetters.has("B")) {
          setGameState("letterQuizB");
        } else if (unlockedLetters.has(letter.id) || (letter.id !== "M" && letter.id !== "B")) {
          setCollectedLetters((prev) => new Set(prev).add(letter.id));
        }
      }
    });

    // Check gate interaction
    if (newX === gate.x && newY === gate.y && collectedLetters.size === 5) {
      setGameState("quiz");
    }

    setTouchStart(null);
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [handleKeyPress]);

  const handleQuizComplete = () => {
    setCollectedLetters((prev) => new Set(prev).add("E2"));
    setGameState("reveal");
  };

  const handleWrongAnswer = () => {
    setShowWrongAnswer(true);
    setTimeout(() => setShowWrongAnswer(false), 2000);
  };

  const handleLetterQuizComplete = (letterId: string) => {
    setUnlockedLetters((prev) => new Set(prev).add(letterId));
    setCollectedLetters((prev) => new Set(prev).add(letterId));
    setGameState("playing");
  };

  if (gameState === "reveal") {
    return <FinalReveal />;
  }

  if (gameState === "quiz") {
    return (
      <Quiz 
        onComplete={handleQuizComplete} 
        onWrongAnswer={handleWrongAnswer}
        showWrongAnswer={showWrongAnswer}
      />
    );
  }

  if (gameState === "letterQuizM") {
    return (
      <LetterQuiz
        letter="M"
        question="What is agni's favourite part about you?"
        options={[
          "a. your eyes",
          "b. your emotional depth",
          "c. your beautiful hair",
          "d. your mind",
          "e. your cheekbones",
          "f. jane and austen",
          "g. all of the above😍😍"
        ]}
        correctAnswer={6}
        onComplete={() => handleLetterQuizComplete("M")}
        onWrongAnswer={handleWrongAnswer}
        showWrongAnswer={showWrongAnswer}
      />
    );
  }

  if (gameState === "letterQuizB") {
    return (
      <LetterQuiz
        letter="B"
        question="What is the name of the little african kid?"
        options={[
          "a. Elijah",
          "b. Emahn",
          "c. Elias",
          "d. Robert Downey Jr."
        ]}
        correctAnswer={2}
        onComplete={() => handleLetterQuizComplete("B")}
        onWrongAnswer={handleWrongAnswer}
        showWrongAnswer={showWrongAnswer}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-soft via-background to-accent flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="mb-6 text-center animate-fade-in">
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
          <Heart className="text-primary fill-primary animate-pulse" />
          Find the Letters
          <Heart className="text-primary fill-primary animate-pulse" />
        </h1>
        <p className="text-muted-foreground text-sm sm:text-base">Swipe to find all letters!</p>
      </div>

      <div className="mb-4 flex gap-2 flex-wrap justify-center">
        {["B", "E", "M", "I", "N", "E"].map((letter, idx) => {
          const letterId = idx === 5 ? "E2" : letter;
          const isCollected = collectedLetters.has(letterId);
          return (
            <div
              key={idx}
              className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center font-bold text-lg sm:text-xl transition-all ${
                isCollected
                  ? "bg-primary text-primary-foreground shadow-lg scale-110"
                  : "bg-card border-2 border-border text-muted-foreground"
              }`}
            >
              {isCollected ? letter : "?"}
            </div>
          );
        })}
      </div>

      <div
        className="relative bg-card rounded-2xl p-4 shadow-[var(--shadow-soft)] border-4 border-primary/20 touch-none"
        style={{
          width: MAP_WIDTH * CELL_SIZE,
          height: MAP_HEIGHT * CELL_SIZE,
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Grid */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: MAP_HEIGHT }).map((_, y) =>
            Array.from({ length: MAP_WIDTH }).map((_, x) => (
              <div
                key={`${x}-${y}`}
                className="absolute border border-border/10"
                style={{
                  left: x * CELL_SIZE,
                  top: y * CELL_SIZE,
                  width: CELL_SIZE,
                  height: CELL_SIZE,
                }}
              />
            ))
          )}
        </div>

        {/* Letters */}
        {letters.map((letter) => {
          if (collectedLetters.has(letter.id)) return null;
          if (letter.id === "E2" && collectedLetters.size < 5) return null;

          const isLocked = (letter.id === "M" || letter.id === "B") && !unlockedLetters.has(letter.id);
          return (
            <div
              key={letter.id}
              className={`absolute flex items-center justify-center text-2xl font-bold animate-pulse ${
                isLocked ? "text-muted-foreground/30" : "text-primary"
              }`}
              style={{
                left: letter.x * CELL_SIZE,
                top: letter.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
                opacity: 0.4,
              }}
            >
              {isLocked ? "🔒" : (letter.id === "E2" ? "E" : letter.id)}
            </div>
          );
        })}

        {/* Gate */}
        {collectedLetters.size < 5 && (
          <div
            className="absolute flex items-center justify-center text-4xl"
            style={{
              left: gate.x * CELL_SIZE,
              top: gate.y * CELL_SIZE,
              width: CELL_SIZE,
              height: CELL_SIZE,
            }}
          >
            🚪
          </div>
        )}

        {/* Player */}
        <div
          className="absolute flex items-center justify-center transition-all duration-150 animate-pulse"
          style={{
            left: playerPos.x * CELL_SIZE,
            top: playerPos.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        >
          <img 
            src={herPhoto} 
            alt="Her" 
            className="w-12 h-12 rounded-full object-cover border-4 border-primary shadow-lg"
          />
        </div>
      </div>

      <div className="mt-4 text-center text-sm text-muted-foreground max-w-md">
        {collectedLetters.size < 5 ? (
          <p>Collect all 5 letters to unlock the gate!</p>
        ) : (
          <p className="text-primary font-semibold animate-pulse">
            All letters collected! Go to the gate 🚪
          </p>
        )}
      </div>
    </div>
  );
};

export default Game;
