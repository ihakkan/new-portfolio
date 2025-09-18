// @ts-nocheck
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IdleFace = () => (
  <>
    <motion.div
      className="absolute w-2 h-4 bg-accent rounded-full"
      style={{ left: '35%', top: '40%' }}
      animate={{ scaleY: [1, 0.8, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className="absolute w-2 h-4 bg-accent rounded-full"
      style={{ right: '35%', top: '40%' }}
      animate={{ scaleY: [1, 0.8, 1] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
    />
    <motion.svg
      className="absolute"
      width="32"
      height="12"
      viewBox="0 0 32 12"
      style={{ bottom: '30%', left: 'calc(50% - 16px)' }}
      initial={{ pathLength: 0.5, pathOffset: 0.25 }}
      animate={{ pathLength: [0.6, 0.5, 0.6], y: [0, -1, 0] }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M 4 6 C 8 10, 24 10, 28 6"
        stroke="hsl(var(--accent))"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </motion.svg>
  </>
);

const ListeningFace = () => (
  <>
    <motion.div 
      className="w-8 h-8 rounded-full bg-accent"
      animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
    />
  </>
);

const SpeakingFace = () => (
  <>
    <motion.div
        className="w-12 h-4 bg-accent rounded-full"
        style={{ bottom: '30%', left: 'calc(50% - 24px)' }}
        animate={{ scaleY: [1, 0.3, 1] }}
        transition={{ duration: 0.3, repeat: Infinity, ease: "easeInOut" }}
    />
    <motion.div
      className="absolute w-2 h-5 bg-accent rounded-full"
      style={{ left: '35%', top: '40%' }}
    />
    <motion.div
      className="absolute w-2 h-5 bg-accent rounded-full"
      style={{ right: '35%', top: '40%' }}
    />
  </>
);


const ProcessingFace = () => (
    <>
        <motion.div
            className="absolute w-2 h-4 bg-accent rounded-full"
            style={{ left: '35%', top: '40%' }}
            animate={{ y: [-4, 4, -4] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
            className="absolute w-2 h-4 bg-accent rounded-full"
            style={{ right: '35%', top: '40%' }}
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
        />
    </>
);

const ErrorFace = () => (
  <>
    <motion.div
      className="absolute w-4 h-1 bg-red-500 transform -rotate-45"
      style={{ left: '35%', top: '45%' }}
    />
     <motion.div
      className="absolute w-4 h-1 bg-red-500 transform rotate-45"
      style={{ left: '35%', top: '45%' }}
    />
    <motion.div
      className="absolute w-4 h-1 bg-red-500 transform -rotate-45"
      style={{ right: '35%', top: '45%' }}
    />
     <motion.div
      className="absolute w-4 h-1 bg-red-500 transform rotate-45"
      style={{ right: '35%', top: '45%' }}
    />
  </>
);

const FaceComponent = ({ status }) => {
  switch (status) {
    case 'listening':
      return <ListeningFace />;
    case 'speaking':
      return <SpeakingFace />;
    case 'processing':
        return <ProcessingFace />;
    case 'error':
        return <ErrorFace />;
    case 'idle':
    default:
      return <IdleFace />;
  }
};

const AnimatedBotAvatar = ({ status }) => {
  return (
    <div className="relative w-40 h-40">
        <motion.div
            className="absolute inset-0 border-2 border-accent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
            className="absolute inset-2 border border-accent/50 rounded-full"
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-24 h-24 flex items-center justify-center">
                 <AnimatePresence mode="wait">
                    <motion.div
                        key={status}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        <FaceComponent status={status} />
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    </div>
  );
};

export default AnimatedBotAvatar;
