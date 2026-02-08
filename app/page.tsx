/* eslint-disable @next/next/no-img-element */
"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion"; // Animation library
import confetti from "canvas-confetti";

export default function ValentineGame() {
  const [stage, setStage] = useState(0); // 0: Start, 1: Love Meter, 2: Quiz, 3: Proposal

  // --- STAGE 1: LOVE METER ---
  const [loveMeter, setLoveMeter] = useState(0);
  const handlePump = () => {
    if (loveMeter < 100) {
      setLoveMeter(loveMeter + 10);
    } else {
      setStage(2); // Move to next stage when full
    }
  };

  // --- STAGE 2: QUIZ ---
  // CUSTOMIZE THIS QUESTION!
  const quizQuestion = "Where was our first date?";
  const quizOptions = [
    { text: "Zakynthos", correct: false },
    { text: "The Moon", correct: false },
    { text: "IPA Conference", correct: true }, // Set this to true for the right answer
  ];
  const [wrongAnswer, setWrongAnswer] = useState(false);

  const handleQuizAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setStage(3); // Move to final stage
    } else {
      setWrongAnswer(true);
      setTimeout(() => setWrongAnswer(false), 500); // Shake effect reset
    }
  };

  // --- STAGE 3: PROPOSAL ---
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleYesClick = () => {
    setYesPressed(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });
  };

  const phrases = [
    "No",
    "Are you sure?",
    "Really?",
    "Pookie please 🥺",
    "Don't do this!",
    "I'm gonna cry...",
  ];

  // --- RENDER ---
  return (
    <div className='min-h-screen bg-rose-50 flex flex-col items-center justify-center p-4 font-[family-name:var(--font-fredoka)] overflow-hidden'>
      {/* BACKGROUND DECORATION */}
      <div className='absolute inset-0 pointer-events-none opacity-30'>
        <div className='absolute top-10 left-10 text-4xl animate-bounce'>
          ❤️
        </div>
        <div className='absolute bottom-20 right-10 text-4xl animate-pulse'>
          💖
        </div>
        <div className='absolute top-1/2 left-5 text-2xl animate-spin'>💌</div>
      </div>

      <div className='z-10 w-full max-w-md bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-4 border-rose-200 text-center'>
        {/* --- STAGE 0: START --- */}
        {stage === 0 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className='space-y-6'>
            <h1 className='text-3xl md:text-4xl font-bold text-rose-500'>
              The Love Quest
            </h1>
            <p className='text-gray-600 text-lg'>
              Are you ready to prove your love to unlock a surprise?
            </p>
            <button
              onClick={() => setStage(1)}
              className='bg-rose-500 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg hover:bg-rose-600 hover:scale-105 transition-all'>
              Start Game 🎮
            </button>
          </motion.div>
        )}

        {/* --- STAGE 1: LOVE METER --- */}
        {stage === 1 && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className='space-y-6'>
            <h2 className='text-2xl font-bold text-rose-500'>
              Level 1: Fill the Heart!
            </h2>
            <p className='text-gray-600'>Tap the button as fast as you can!</p>

            {/* Progress Bar */}
            <div className='w-full bg-gray-200 rounded-full h-8 overflow-hidden border-2 border-rose-300'>
              <div
                className='bg-rose-500 h-full transition-all duration-200 ease-out flex items-center justify-center text-white text-xs font-bold'
                style={{ width: `${loveMeter}%` }}>
                {loveMeter}%
              </div>
            </div>

            <button
              onClick={handlePump}
              className='bg-red-500 text-white w-24 h-24 rounded-full text-3xl shadow-xl active:scale-90 transition-transform'>
              ❤️
            </button>
          </motion.div>
        )}

        {/* --- STAGE 2: QUIZ --- */}
        {stage === 2 && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className='space-y-6'>
            <h2 className='text-2xl font-bold text-rose-500'>
              Level 2: Knowledge Check
            </h2>
            <p className='text-xl font-medium text-gray-700'>{quizQuestion}</p>

            <div className='flex flex-col gap-4 mt-4'>
              {quizOptions.map((option, index) => (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.95 }}
                  animate={wrongAnswer ? { x: [-10, 10, -10, 10, 0] } : {}}
                  onClick={() => handleQuizAnswer(option.correct)}
                  className='bg-white border-2 border-rose-300 text-rose-500 py-3 rounded-xl font-bold hover:bg-rose-50 transition-colors shadow-sm'>
                  {option.text}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* --- STAGE 3: FINAL PROPOSAL --- */}
        {stage === 3 && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}>
            {yesPressed ? (
              <div className='space-y-4'>
                <img
                  src='https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif'
                  alt='Bear Kiss'
                  className='w-full rounded-lg'
                />
                <h1 className='text-3xl font-bold text-rose-600'>
                  YAYYY! I LOVE YOU! ❤️
                </h1>
                <p className='text-gray-500'>
                  See you on the 14th! (more like on 2nd of March) xoxo
                </p>
              </div>
            ) : (
              <div className='space-y-4'>
                <img
                  src='https://media.tenor.com/VIChDQ6ejRQAAAAi/jumping-bear-hearts-no-background.gif'
                  alt='Cute Bear'
                  className='w-48 mx-auto'
                />
                <h1 className='text-3xl font-bold text-rose-500'>
                  Will you be my Valentine?
                </h1>

                <div className='flex flex-wrap justify-center gap-4 mt-8'>
                  <button
                    className='bg-green-500 text-white font-bold rounded-full shadow-lg transition-all'
                    style={{ fontSize: yesButtonSize, padding: "12px 24px" }}
                    onClick={handleYesClick}>
                    Yes
                  </button>
                  <button
                    onClick={() => setNoCount(noCount + 1)}
                    className='bg-rose-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-rose-600 transition-all'>
                    {noCount === 0
                      ? "No"
                      : phrases[Math.min(noCount, phrases.length - 1)]}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
