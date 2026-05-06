import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export function GameProvider({ children }) {
  const [score, setScore] = useState(0);
  const [tapCount, setTapCount] = useState(0);
  const [doubleTapCount, setDoubleTapCount] = useState(0);
  const [longPressDone, setLongPressDone] = useState(false);
  const [panDone, setPanDone] = useState(false);
  const [swipeRightDone, setSwipeRightDone] = useState(false);
  const [swipeLeftDone, setSwipeLeftDone] = useState(false);
  const [pinchDone, setPinchDone] = useState(false);

  const addScore = (pts) => setScore(prev => prev + pts);

  const registerTap = () => {
    addScore(1);
    setTapCount(prev => prev + 1);
  };

  const registerDoubleTap = () => {
    addScore(2);
    setDoubleTapCount(prev => prev + 1);
  };

  const registerLongPress = () => {
    addScore(5);
    setLongPressDone(true);
  };

  const registerPan = () => setPanDone(true);

  const registerSwipeRight = () => {
    addScore(Math.floor(Math.random() * 10) + 1);
    setSwipeRightDone(true);
  };

  const registerSwipeLeft = () => {
    addScore(Math.floor(Math.random() * 10) + 1);
    setSwipeLeftDone(true);
  };

  const registerPinch = () => {
    addScore(3);
    setPinchDone(true);
  };

  const resetGame = () => {
    setScore(0);
    setTapCount(0);
    setDoubleTapCount(0);
    setLongPressDone(false);
    setPanDone(false);
    setSwipeRightDone(false);
    setSwipeLeftDone(false);
    setPinchDone(false);
  };

  const challenges = [
    {
      id: '1', title: 'Зробити 10 кліків',
      desc: 'Натисни на об\'єкт 10 разів',
      done: tapCount >= 10, progress: Math.min(tapCount, 10), total: 10,
    },
    {
      id: '2', title: 'Подвійний клік 5 разів',
      desc: 'Виконай 5 подвійних кліків',
      done: doubleTapCount >= 5, progress: Math.min(doubleTapCount, 5), total: 5,
    },
    {
      id: '3', title: 'Утримати 3 секунди',
      desc: 'Утримуй об\'єкт 3 секунди',
      done: longPressDone, progress: longPressDone ? 1 : 0, total: 1,
    },
    {
      id: '4', title: 'Перетягнути об\'єкт',
      desc: 'Перемісти об\'єкт по екрану',
      done: panDone, progress: panDone ? 1 : 0, total: 1,
    },
    {
      id: '5', title: 'Свайп вправо',
      desc: 'Зроби швидкий свайп вправо',
      done: swipeRightDone, progress: swipeRightDone ? 1 : 0, total: 1,
    },
    {
      id: '6', title: 'Свайп вліво',
      desc: 'Зроби швидкий свайп вліво',
      done: swipeLeftDone, progress: swipeLeftDone ? 1 : 0, total: 1,
    },
    {
      id: '7', title: 'Змінити розмір',
      desc: 'Використай жест пінч (два пальці)',
      done: pinchDone, progress: pinchDone ? 1 : 0, total: 1,
    },
    {
      id: '8', title: 'Отримати 100 очок',
      desc: 'Набери 100 очок у лічильнику',
      done: score >= 100, progress: Math.min(score, 100), total: 100,
    },
    {
      id: '9', title: 'Майстер кліків',
      desc: 'Натисни 20 разів',
      done: tapCount >= 20, progress: Math.min(tapCount, 20), total: 20,
    },
  ];

  return (
    <GameContext.Provider value={{
      score, tapCount, doubleTapCount, longPressDone,
      panDone, swipeRightDone, swipeLeftDone, pinchDone,
      challenges,
      registerTap, registerDoubleTap, registerLongPress,
      registerPan, registerSwipeRight, registerSwipeLeft,
      registerPinch, resetGame,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => useContext(GameContext);
