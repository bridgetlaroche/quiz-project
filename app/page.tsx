"use client";

import { useState } from "react";
import Image from "next/image";
import { questions, personalities, PersonalityType } from "./quizData";

type Screen = "welcome" | "quiz" | "result";

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<PersonalityType, number>>({
    "Artisan Snob": 0,
    "Social Butterfly": 0,
    "Night Owl": 0,
    "Health Nut": 0,
    "Practical Pragmatist": 0,
  });

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setScores({
      "Artisan Snob": 0,
      "Social Butterfly": 0,
      "Night Owl": 0,
      "Health Nut": 0,
      "Practical Pragmatist": 0,
    });
  }

  function handleAnswer(personality: PersonalityType) {
    const newScores = { ...scores, [personality]: scores[personality] + 1 };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function getResult(): PersonalityType {
    let maxScore = 0;
    let winner: PersonalityType = "Artisan Snob";

    for (const [type, score] of Object.entries(scores)) {
      if (score > maxScore) {
        maxScore = score;
        winner = type as PersonalityType;
      }
    }

    return winner;
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-lg w-full text-center">
          <div className="bg-white rounded-3xl shadow-lg p-10">
            <p className="text-accent-coral font-body text-sm font-semibold tracking-widest uppercase mb-4">
              Basecamp Coffee
            </p>
            <h1 className="text-4xl md:text-5xl font-heading text-dark-brown mb-4 leading-tight">
              What&apos;s Your Coffee Personality?
            </h1>
            <p className="text-text-light font-body text-lg mb-8">
              Answer 6 quick questions and we&apos;ll match you with the perfect coffee for your vibe.
            </p>
            <button
              onClick={handleStart}
              className="bg-accent-coral hover:bg-accent-teal text-white font-body font-bold text-lg px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg cursor-pointer"
            >
              Start the Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="max-w-2xl w-full">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-body text-text-light">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm font-body text-text-light">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-soft-beige rounded-full h-3 overflow-hidden">
              <div
                className="bg-accent-coral h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question Card */}
          <div className="bg-white rounded-3xl shadow-lg p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-heading text-dark-brown mb-8">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.answers.map((answer, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(answer.personality)}
                  className="w-full text-left p-4 rounded-2xl border-2 border-soft-beige
                    hover:border-accent-coral hover:bg-accent-coral/5
                    font-body text-dark-brown transition-all duration-200
                    hover:shadow-md hover:scale-[1.01] cursor-pointer"
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const resultType = getResult();
  const result = personalities[resultType];

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
          {/* Result Image */}
          <div className="relative w-full h-64 md:h-80">
            <Image
              src={result.image}
              alt={result.coffee}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Result Content */}
          <div className="p-8 md:p-10 text-center">
            <p className="text-accent-coral font-body text-sm font-semibold tracking-widest uppercase mb-2">
              You&apos;re a...
            </p>
            <h1 className="text-3xl md:text-4xl font-heading text-dark-brown mb-3">
              {result.name}!
            </h1>
            <p className="text-text-light font-body text-lg italic mb-6">
              &ldquo;{result.tagline}&rdquo;
            </p>
            <div className="bg-soft-beige rounded-2xl p-5 mb-8">
              <p className="text-sm font-body text-text-light uppercase tracking-wider mb-1">
                Your Coffee
              </p>
              <p className="text-xl font-heading text-dark-brown">
                {result.coffee}
              </p>
            </div>
            <button
              onClick={handleStart}
              className="bg-accent-teal hover:bg-accent-coral text-white font-body font-bold text-lg px-10 py-4 rounded-full transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg cursor-pointer"
            >
              Retake Quiz
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
