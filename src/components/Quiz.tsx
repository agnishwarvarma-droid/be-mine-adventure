import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Heart, AlertCircle } from "lucide-react";

interface QuizProps {
  onComplete: () => void;
  onWrongAnswer: () => void;
  showWrongAnswer: boolean;
}

const questions = [
  {
    question: "What is agni's favourite car?",
    options: [
      { id: "a", text: "McLaren P1" },
      { id: "b", text: "Mercedes SLR Stirling Moss" },
      { id: "c", text: "Chevrolet Corvette C8" },
      { id: "d", text: "Ford GT Mk2" },
    ],
    correct: "b",
  },
  {
    question: "What would be your ideal breakfast with agni?",
    options: [
      { id: "a", text: "A south indian duo of pongal and upma" },
      { id: "b", text: "A jumbo burrito and tacos" },
      { id: "c", text: "A cornflakes bowl and nutella roti" },
      { id: "d", text: "Waffles and ice cream" },
    ],
    correct: "c",
  },
  {
    question: "Where is our special spot?",
    options: [
      { id: "a", text: "STD booth" },
      { id: "b", text: "Bessy" },
      { id: "c", text: "Ampa Mall" },
      { id: "d", text: "VR Mall" },
    ],
    correct: "a",
  },
];

const Quiz = ({ onComplete, onWrongAnswer, showWrongAnswer }: QuizProps) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");

  const handleSubmit = () => {
    if (!selectedAnswer) return;

    if (selectedAnswer === questions[currentQuestion].correct) {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
      } else {
        onComplete();
      }
    } else {
      onWrongAnswer();
      setSelectedAnswer("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-romantic-soft via-background to-accent flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-6 sm:p-8 bg-card border-4 border-primary/20 shadow-[var(--shadow-soft)] animate-scale-in">
        <div className="text-center mb-6">
          <div className="flex justify-center gap-2 mb-4">
            {[...Array(3)].map((_, i) => (
              <Heart
                key={i}
                className={`w-6 h-6 ${
                  i <= currentQuestion
                    ? "text-primary fill-primary"
                    : "text-muted-foreground"
                }`}
              />
            ))}
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
            Answer to Unlock the Final Letter
          </h2>
          <p className="text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</p>
        </div>

        {showWrongAnswer && (
          <div className="mb-6 p-4 bg-destructive/10 border-2 border-destructive rounded-lg flex items-center gap-3 animate-scale-in">
            <AlertCircle className="w-6 h-6 text-destructive flex-shrink-0" />
            <p className="text-destructive font-semibold">Wrong answer, try again 😡</p>
          </div>
        )}

        <div className="mb-6">
          <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-4">
            {questions[currentQuestion].question}
          </h3>
          <div className="space-y-3">
            {questions[currentQuestion].options.map((option) => (
              <button
                key={option.id}
                onClick={() => setSelectedAnswer(option.id)}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  selectedAnswer === option.id
                    ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                    : "bg-secondary text-secondary-foreground border-border hover:border-primary hover:scale-102"
                }`}
              >
                <span className="font-semibold">{option.id.toUpperCase()}.</span> {option.text}
              </button>
            ))}
          </div>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={!selectedAnswer}
          className="w-full text-lg py-6 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg disabled:opacity-50"
          size="lg"
        >
          Submit Answer
        </Button>
      </Card>
    </div>
  );
};

export default Quiz;
