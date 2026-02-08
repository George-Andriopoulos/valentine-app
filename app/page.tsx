/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ValentineGame() {
  const [stage, setStage] = useState(0);

  // --- STAGE 1: LOVE METER ---
  const [loveMeter, setLoveMeter] = useState(0);
  const handlePump = () => {
    if (loveMeter < 100) {
      setLoveMeter((prev) => Math.min(prev + 10, 100));
    }
  };
  // Check win condition for meter
  useEffect(() => {
    if (loveMeter >= 100) {
      setTimeout(() => setStage(2), 500);
    }
  }, [loveMeter]);

  // --- STAGE 2: CATCH THE KISSES ---
  const [kissCount, setKissCount] = useState(0);
  const [kissPos, setKissPos] = useState({ top: "50%", left: "50%" });

  const moveKiss = () => {
    const randomTop = Math.floor(Math.random() * 80) + 10;
    const randomLeft = Math.floor(Math.random() * 80) + 10;
    setKissPos({ top: `${randomTop}%`, left: `${randomLeft}%` });
  };

  const handleKissClick = () => {
    if (kissCount < 4) {
      setKissCount(kissCount + 1);
      moveKiss();
    } else {
      setStage(3);
    }
  };

  // --- STAGE 3: BEAR WALK ---
  const [bearPosition, setBearPosition] = useState(0);
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setBearPosition(val);
    if (val >= 100) {
      setTimeout(() => setStage(4), 500);
    }
  };

  // --- STAGE 4: UNSCRAMBLE ---
  const secretWord = "FOREVER"; // CHANGE THIS IF YOU WANT
  const scrambled = "EOFRVRE"; // MAKE SURE THIS MATCHES THE LETTERS
  const [guess, setGuess] = useState("");
  const [shakeInput, setShakeInput] = useState(false);

  const handleUnscrambleSubmit = () => {
    if (guess.toUpperCase().trim() === secretWord) {
      setStage(5);
    } else {
      setShakeInput(true);
      setTimeout(() => setShakeInput(false), 500);
      setGuess("");
    }
  };

  // --- STAGE 5: MEMORY MATCH ---
  const [cards, setCards] = useState([
    { id: 1, emoji: "🐻", flipped: false, matched: false },
    { id: 2, emoji: "🌹", flipped: false, matched: false },
    { id: 3, emoji: "💍", flipped: false, matched: false },
    { id: 4, emoji: "🐻", flipped: false, matched: false },
    { id: 5, emoji: "🌹", flipped: false, matched: false },
    { id: 6, emoji: "💍", flipped: false, matched: false },
  ]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);

  useEffect(() => {
    if (stage === 5) {
      const shuffled = [...cards].sort(() => Math.random() - 0.5);
      setCards(shuffled);
    }
  }, [stage]);

  const handleCardClick = (index: number) => {
    if (
      flippedIndices.length >= 2 ||
      cards[index].flipped ||
      cards[index].matched
    )
      return;

    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      if (newCards[first].emoji === newCards[second].emoji) {
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[first].matched = true;
          matchedCards[second].matched = true;
          setCards(matchedCards);
          setFlippedIndices([]);
          if (matchedCards.every((c) => c.matched))
            setTimeout(() => setStage(6), 1000);
        }, 500);
      } else {
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[first].flipped = false;
          resetCards[second].flipped = false;
          setCards(resetCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  // --- STAGE 6: HEARTBEAT CODE (SIMON SAYS) ---
  const colors = ["red", "blue", "green", "yellow"];
  const [sequence, setSequence] = useState<string[]>([]);
  const [userStep, setUserStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [flashColor, setFlashColor] = useState("");
  const [simonMessage, setSimonMessage] = useState("Watch the pattern!");

  const startSimonGame = () => {
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const newSequence = [...sequence, randomColor];
    setSequence(newSequence);
    setUserStep(0);
    setIsPlaying(true);
    playSequence(newSequence);
  };

  const playSequence = (seq: string[]) => {
    let i = 0;
    const interval = setInterval(() => {
      setFlashColor(seq[i]);
      setTimeout(() => setFlashColor(""), 500);
      i++;
      if (i >= seq.length) {
        clearInterval(interval);
        setIsPlaying(false);
        setSimonMessage("Your turn!");
      }
    }, 1000);
  };

  const handleSimonClick = (color: string) => {
    if (isPlaying) return;

    if (color === sequence[userStep]) {
      if (userStep === sequence.length - 1) {
        if (sequence.length === 4) {
          // WIN CONDITION
          setSimonMessage("Perfect!");
          setTimeout(() => setStage(7), 1000);
        } else {
          setSimonMessage("Correct! Next level...");
          setTimeout(startSimonGame, 1000);
        }
      } else {
        setUserStep(userStep + 1);
      }
    } else {
      setSimonMessage("Wrong! Try again.");
      setSequence([]);
      setTimeout(startSimonGame, 1500);
    }
  };

  useEffect(() => {
    if (stage === 6 && sequence.length === 0) {
      setTimeout(startSimonGame, 1000);
    }
  }, [stage]);

  // --- STAGE 7: FIND KEY ---
  const [boxStatus, setBoxStatus] = useState(["closed", "closed", "closed"]);
  const [winningBox, setWinningBox] = useState(1);
  useEffect(() => {
    setWinningBox(Math.floor(Math.random() * 3));
  }, []);

  const handleBoxClick = (index: number) => {
    if (index === winningBox) {
      const newStatus = [...boxStatus];
      newStatus[index] = "open-key";
      setBoxStatus(newStatus);
      setTimeout(() => setStage(8), 1000);
    } else {
      const newStatus = [...boxStatus];
      newStatus[index] = "open-empty";
      setBoxStatus(newStatus);
    }
  };

  // --- STAGE 8: QUIZ ---
  const quizQuestion = "Where was our first kiss?";
  const quizOptions = [
    { text: "Zakynthos", correct: false },
    { text: "The Moon", correct: false },
    { text: "IPA Conference in Serbia", correct: true },
  ];
  const [wrongAnswer, setWrongAnswer] = useState(false);

  const handleQuizAnswer = (isCorrect: boolean) => {
    if (isCorrect) setStage(9);
    else {
      setWrongAnswer(true);
      setTimeout(() => setWrongAnswer(false), 500);
    }
  };

  // --- STAGE 9: PROPOSAL ---
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleYesClick = () => {
    setYesPressed(true);
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
  };

  // Fixed Type Error Here:
  const handleNoHover = (e: React.MouseEvent<HTMLButtonElement>) => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;
    e.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  };

  const phrases = [
    "No",
    "Are you sure?",
    "Really?",
    "Pookie please 🥺",
    "Don't do this!",
    "I'm gonna cry...",
  ];

  const variants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
  };

  return (
    // Fixed Tailwind Warnings here
    <div className='min-h-screen bg-rose-50 flex flex-col items-center justify-center p-4 font-(family-name:--font-fredoka) overflow-hidden'>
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

      <div className='z-10 w-full max-w-md bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 border-4 border-rose-200 text-center relative min-h-125 flex flex-col justify-center'>
        <AnimatePresence mode='wait'>
          {/* STAGE 0: START */}
          {stage === 0 && (
            <motion.div
              key='start'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h1 className='text-3xl md:text-4xl font-bold text-rose-500'>
                The Love Quest
              </h1>
              <p className='text-gray-600 text-lg'>
                Are you ready to prove your love?
              </p>
              <button
                onClick={() => setStage(1)}
                className='bg-rose-500 text-white px-8 py-4 rounded-full text-xl font-bold shadow-lg hover:bg-rose-600 hover:scale-105 transition-all'>
                Start Game 🎮
              </button>
            </motion.div>
          )}

          {/* STAGE 1: LOVE METER */}
          {stage === 1 && (
            <motion.div
              key='meter'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 1: Fill the Heart!
              </h2>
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

          {/* STAGE 2: KISS CATCH */}
          {stage === 2 && (
            <motion.div
              key='kisses'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='w-full h-full flex flex-col items-center'>
              <h2 className='text-2xl font-bold text-rose-500 mb-4'>
                Level 2: Catch the Kisses!
              </h2>
              <div className='text-xl font-bold text-rose-400 mb-4'>
                {kissCount} / 5 💋
              </div>
              <div className='relative w-full h-48 bg-rose-100 rounded-xl border-2 border-dashed border-rose-300 overflow-hidden'>
                <button
                  onClick={handleKissClick}
                  style={{
                    top: kissPos.top,
                    left: kissPos.left,
                    position: "absolute",
                    transform: "translate(-50%, -50%)",
                  }}
                  className='text-4xl hover:scale-110 transition-transform cursor-pointer'>
                  🐻
                </button>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: BEAR WALK */}
          {stage === 3 && (
            <motion.div
              key='bear-walk'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 3: Come to me!
              </h2>
              <div className='relative w-full h-20 flex items-center justify-between px-2'>
                <motion.div
                  className='text-4xl absolute z-10'
                  style={{ left: `${bearPosition}%`, x: "-50%" }}
                  animate={{ y: [0, -5, 0] }}
                  transition={{ repeat: Infinity, duration: 0.5 }}>
                  🐻
                </motion.div>
                <div className='absolute right-0 text-4xl'>❤️</div>
                <div className='w-full h-2 bg-rose-200 rounded-full absolute top-1/2 -translate-y-1/2 left-0' />
              </div>
              <input
                type='range'
                min='0'
                max='100'
                value={bearPosition}
                onChange={handleSliderChange}
                className='w-full h-4 bg-rose-200 rounded-lg appearance-none cursor-pointer accent-rose-500'
              />
            </motion.div>
          )}

          {/* STAGE 4: UNSCRAMBLE */}
          {stage === 4 && (
            <motion.div
              key='unscramble'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 4: Secret Password
              </h2>
              <p className='text-gray-600'>Unscramble the word to proceed!</p>

              <div className='text-3xl font-mono tracking-widest text-rose-400 font-bold mb-4 bg-rose-50 p-2 rounded'>
                {scrambled}
              </div>

              <motion.input
                type='text'
                placeholder='Type answer...'
                value={guess}
                onChange={(e) => setGuess(e.target.value)}
                animate={shakeInput ? { x: [-10, 10, -10, 10, 0] } : {}}
                className='w-full p-3 border-2 border-rose-300 rounded-lg text-center uppercase text-xl focus:outline-none focus:border-rose-500'
              />

              <button
                onClick={handleUnscrambleSubmit}
                className='bg-rose-500 text-white px-6 py-2 rounded-full font-bold shadow-md hover:bg-rose-600'>
                Submit
              </button>
            </motion.div>
          )}

          {/* STAGE 5: MEMORY MATCH */}
          {stage === 5 && (
            <motion.div
              key='memory'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 5: Memory Match
              </h2>
              <div className='grid grid-cols-3 gap-4 mt-4'>
                {cards.map((card, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleCardClick(index)}
                    className={`h-20 w-full rounded-xl text-3xl flex items-center justify-center border-2 shadow-sm transition-all duration-300 ${card.flipped || card.matched ? "bg-white border-rose-400 rotate-y-180" : "bg-rose-500 border-rose-600"}`}>
                    {card.flipped || card.matched ? card.emoji : "❓"}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STAGE 6: SIMON SAYS */}
          {stage === 6 && (
            <motion.div
              key='simon'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 6: Heartbeat Code
              </h2>
              <p className='text-gray-600 h-6'>{simonMessage}</p>

              {/* Fixed Tailwind Warning here */}
              <div className='grid grid-cols-2 gap-4 max-w-50 mx-auto mt-4'>
                {colors.map((color) => (
                  <motion.button
                    key={color}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleSimonClick(color)}
                    // Fixed Brightness Type Error Here
                    animate={
                      flashColor === color
                        ? { scale: 1.1, filter: "brightness(1.5)" }
                        : { scale: 1, filter: "brightness(1)" }
                    }
                    className={`h-20 w-20 rounded-2xl shadow-lg border-4 border-${color}-600`}
                    style={{
                      backgroundColor:
                        color === "yellow"
                          ? "#fbbf24"
                          : color === "red"
                            ? "#ef4444"
                            : color === "blue"
                              ? "#3b82f6"
                              : "#22c55e",
                    }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* STAGE 7: FIND KEY */}
          {stage === 7 && (
            <motion.div
              key='key'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 7: Find the Key 🗝️
              </h2>
              <div className='flex justify-center gap-4 mt-8'>
                {boxStatus.map((status, index) => (
                  <motion.button
                    key={index}
                    whileTap={{ scale: 0.9 }}
                    animate={
                      status === "open-empty" ? { x: [-5, 5, -5, 5, 0] } : {}
                    }
                    onClick={() => handleBoxClick(index)}
                    className='text-5xl bg-rose-100 p-4 rounded-xl border-2 border-rose-200'>
                    {status === "closed"
                      ? "🎁"
                      : status === "open-key"
                        ? "🗝️"
                        : "💨"}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STAGE 8: QUIZ */}
          {stage === 8 && (
            <motion.div
              key='quiz'
              variants={variants}
              initial='hidden'
              animate='visible'
              exit='exit'
              className='space-y-6'>
              <h2 className='text-2xl font-bold text-rose-500'>
                Level 8: Final Check
              </h2>
              <p className='text-xl font-medium text-gray-700'>
                {quizQuestion}
              </p>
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

          {/* STAGE 9: PROPOSAL */}
          {stage === 9 && (
            <motion.div
              key='proposal'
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
                    See you on the 14th (more like 2nd of March)! xoxo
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
                  <div className='flex flex-wrap justify-center gap-4 mt-8 relative'>
                    <button
                      className='bg-green-500 text-white font-bold rounded-full shadow-lg transition-all z-10'
                      style={{ fontSize: yesButtonSize, padding: "12px 24px" }}
                      onClick={handleYesClick}>
                      Yes
                    </button>
                    <button
                      onMouseEnter={handleNoHover}
                      onClick={() => setNoCount(noCount + 1)}
                      className='bg-rose-500 text-white font-bold py-3 px-6 rounded-full shadow-lg hover:bg-rose-600 transition-all absolute'
                      style={{ top: 0, right: -100, position: "relative" }}>
                      {noCount === 0
                        ? "No"
                        : phrases[Math.min(noCount, phrases.length - 1)]}
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
