import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface LetterQuizProps {
  letter: string;
  question: string;
  options: string[];
  correctAnswer: number;
  onComplete: () => void;
  onWrongAnswer: () => void;
  showWrongAnswer: boolean;
}

const LetterQuiz = ({
  letter,
  question,
  options,
  correctAnswer,
  onComplete,
  onWrongAnswer,
  showWrongAnswer,
}: LetterQuizProps) => {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    if (selectedAnswer === correctAnswer) {
      onComplete();
    } else {
      onWrongAnswer();
      setSelectedAnswer(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-soft via-background to-accent flex items-center justify-center p-4">
      <Card className="w-full max-w-lg p-6 sm:p-8 animate-scale-in">
        <div className="mb-6 text-center">
          <div className="text-6xl mb-4 animate-bounce">{letter}</div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Unlock the Letter!
          </h2>
        </div>

        <div className="space-y-4">
          <p className="text-lg font-medium text-foreground mb-4">{question}</p>

          <div className="space-y-2">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => setSelectedAnswer(index)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  selectedAnswer === index
                    ? "border-primary bg-primary/10 scale-105"
                    : "border-border hover:border-primary/50 hover:bg-card"
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          {showWrongAnswer && (
            <div className="text-center text-destructive font-semibold animate-pulse text-lg">
              Wrong answer, try again 😡
            </div>
          )}

          <Button
            onClick={handleSubmit}
            disabled={selectedAnswer === null}
            className="w-full mt-4 text-lg"
            size="lg"
          >
            Submit Answer
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default LetterQuiz;
