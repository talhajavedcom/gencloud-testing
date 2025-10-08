'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  Server, Users, Globe } from 'lucide-react';


const codeLines = [
  'const data = {',
  '  user: "clientA",',
  '  payload: "secure-data",',
  '};',
  '',
  'deployToCloud(data);',
];

const cloudNodes = [
  { icon: <Server size={38} color="#FF9900" />, label: 'AWS', color: '#FF9900', x: 60, y: 0 },
  { icon: <Users size={38} color="#0078D4" />, label: 'Azure', color: '#0078D4', x: 0, y: 70 },
  { icon: <Globe size={38} color="#4285F4" />, label: 'GCP', color: '#4285F4', x: 120, y: 70 },
];

export default function HeroAnimation() {
  const [typedLines, setTypedLines] = useState([]);
  const [deploying, setDeploying] = useState(false);
  const [pulse, setPulse] = useState(false);
  const codeRef = useRef(null);

  // Typing animation
  useEffect(() => {
    let i = 0;
    let j = 0;
    let currentLine = '';
    let lines = [];
    let typing;
    function type() {
      if (i < codeLines.length) {
        if (j < codeLines[i].length) {
          currentLine += codeLines[i][j];
          lines = [...typedLines.slice(0, i), currentLine];
          setTypedLines([...lines, ...codeLines.slice(i + 1).map(() => '')]);
          j++;
          typing = setTimeout(type, 30);
        } else {
          i++;
          j = 0;
          currentLine = '';
          typing = setTimeout(type, 200);
        }
      } else {
        setTimeout(() => setDeploying(true), 600);
      }
    }
    setTypedLines(['']);
    setDeploying(false);
    setPulse(false);
    type();
    return () => clearTimeout(typing);
    // eslint-disable-next-line
  }, []);

  // Pulse animation for data flow
  useEffect(() => {
    if (deploying) {
      setPulse(true);
      const timeout = setTimeout(() => setPulse(false), 1800);
      return () => clearTimeout(timeout);
    }
  }, [deploying]);

  return (
    <div className="w-full h-[340px] md:h-[420px] flex flex-col items-center justify-center relative select-none">
      {/* Animated code block */}
      <motion.div
        className="bg-[#181c2a] border border-blue-900/40 rounded-xl shadow-xl px-6 py-4 text-left text-green-200 font-mono text-base md:text-lg w-[320px] md:w-[400px] min-h-[180px] mb-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        ref={codeRef}
      >
        {typedLines.map((line, idx) => (
          <div key={idx} className="whitespace-pre">{line}</div>
        ))}
        {deploying && (
          <motion.div
            className="text-blue-400 mt-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            $ deploy --to cloud
          </motion.div>
        )}
      </motion.div>
      {/* Network graph */}
      <div className="relative w-[220px] h-[120px] md:w-[320px] md:h-[180px] mx-auto">
        {/* Central node (code) */}
        <motion.div
          className="absolute left-[90px] md:left-[140px] top-[60px] md:top-[90px] w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-500 rounded-full flex items-center justify-center shadow-lg border-2 border-blue-300 z-10"
          animate={pulse ? { scale: [1, 1.2, 1], boxShadow: [
            '0 0 0px 0px #00f',
            '0 0 16px 8px #00f',
            '0 0 0px 0px #00f',
          ] } : {}}
          transition={{ duration: 1.2 }}
        >
          <span className="text-white font-bold text-lg">&lt;/&gt;</span>
        </motion.div>
        {/* Cloud service nodes */}
        {cloudNodes.map((node, idx) => (
          <motion.div
            key={node.label}
            className="absolute flex flex-col items-center"
            style={{ left: node.x, top: node.y }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + idx * 0.2, duration: 0.5 }}
          >
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow border-2" style={{ borderColor: node.color }}>
              {node.icon}
            </div>
            <span className="text-xs font-semibold mt-1" style={{ color: node.color }}>{node.label}</span>
          </motion.div>
        ))}
        {/* Animated lines (data flow) */}
        {cloudNodes.map((node, idx) => (
          <motion.div
            key={node.label + '-line'}
            className="absolute"
            style={{
              left: 110,
              top: 80,
              width: node.x - 30,
              height: node.y - 20,
              pointerEvents: 'none',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 + idx * 0.2, duration: 0.5 }}
          >
            <svg width={Math.abs(node.x - 30)} height={Math.abs(node.y - 20)}>
              <motion.line
                x1={0}
                y1={0}
                x2={node.x - 30}
                y2={node.y - 20}
                stroke={node.color}
                strokeWidth={pulse ? 6 : 3}
                strokeDasharray="6 4"
                initial={{ strokeDashoffset: 60 }}
                animate={pulse ? { strokeDashoffset: [60, 0] } : { strokeDashoffset: 0 }}
                transition={{ duration: 1.2, delay: pulse ? 0 : 0.5 }}
              />
            </svg>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
