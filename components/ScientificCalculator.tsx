
import React, { useState } from 'react';
import { Delete, RotateCcw, Equal, ChevronDown } from 'lucide-react';

const ScientificCalculator: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [isDegree, setIsDegree] = useState(true);

  const handleNumber = (num: string) => {
    setDisplay(prev => {
      if (prev === '0' || prev === 'Error') return num;
      if (num === '.' && prev.includes('.')) return prev;
      return prev + num;
    });
  };

  const handleOperator = (op: string) => {
    if (display === 'Error') return;
    setEquation(prev => prev + display + ' ' + op + ' ');
    setDisplay('0');
  };

  const calculate = () => {
    try {
      let finalEq = equation + display;
      // Replace display symbols with math symbols
      finalEq = finalEq.replace(/×/g, '*').replace(/÷/g, '/');
      
      // Basic validation: remove trailing operator if exists
      if (/[+\-*/]\s*$/.test(finalEq)) {
        finalEq = finalEq.replace(/[+\-*/]\s*$/, '');
      }

      // eslint-disable-next-line no-eval
      const result = eval(finalEq);
      
      if (isNaN(result) || !isFinite(result)) {
        setDisplay('Error');
      } else {
        // Precision handling
        const formatted = Number(Number(result).toFixed(10));
        setDisplay(String(formatted));
      }
      setEquation('');
    } catch (e) {
      setDisplay('Error');
    }
  };

  const clear = () => {
    setDisplay('0');
    setEquation('');
  };

  const backspace = () => {
    setDisplay(prev => {
      if (prev.length <= 1 || prev === 'Error') return '0';
      return prev.slice(0, -1);
    });
  };

  const scientificFunc = (func: string) => {
    const val = parseFloat(display);
    if (isNaN(val)) return;
    
    let result = 0;
    try {
      switch(func) {
        case 'sin': result = isDegree ? Math.sin(val * (Math.PI / 180)) : Math.sin(val); break;
        case 'cos': result = isDegree ? Math.cos(val * (Math.PI / 180)) : Math.cos(val); break;
        case 'tan': result = isDegree ? Math.tan(val * (Math.PI / 180)) : Math.tan(val); break;
        case 'log': result = Math.log10(val); break;
        case 'ln': result = Math.log(val); break;
        case 'sqrt': result = Math.sqrt(val); break;
        case 'sq': result = Math.pow(val, 2); break;
        case 'exp': result = Math.exp(val); break;
        default: return;
      }
      setDisplay(String(Number(result.toFixed(8))));
    } catch (e) {
      setDisplay('Error');
    }
  };

  const buttons = [
    { label: 'C', onClick: clear, type: 'clear' },
    { label: 'DEL', onClick: backspace, type: 'clear', icon: Delete },
    { label: '√', onClick: () => scientificFunc('sqrt'), type: 'sci' },
    { label: '÷', onClick: () => handleOperator('÷'), type: 'op' },
    
    { label: 'sin', onClick: () => scientificFunc('sin'), type: 'sci' },
    { label: 'cos', onClick: () => scientificFunc('cos'), type: 'sci' },
    { label: 'tan', onClick: () => scientificFunc('tan'), type: 'sci' },
    { label: '×', onClick: () => handleOperator('×'), type: 'op' },

    { label: '7', onClick: () => handleNumber('7'), type: 'num' },
    { label: '8', onClick: () => handleNumber('8'), type: 'num' },
    { label: '9', onClick: () => handleNumber('9'), type: 'num' },
    { label: '-', onClick: () => handleOperator('-'), type: 'op' },

    { label: '4', onClick: () => handleNumber('4'), type: 'num' },
    { label: '5', onClick: () => handleNumber('5'), type: 'num' },
    { label: '6', onClick: () => handleNumber('6'), type: 'num' },
    { label: '+', onClick: () => handleOperator('+'), type: 'op' },

    { label: '1', onClick: () => handleNumber('1'), type: 'num' },
    { label: '2', onClick: () => handleNumber('2'), type: 'num' },
    { label: '3', onClick: () => handleNumber('3'), type: 'num' },
    { label: 'log', onClick: () => scientificFunc('log'), type: 'sci' },

    { label: '0', onClick: () => handleNumber('0'), type: 'num' },
    { label: '.', onClick: () => handleNumber('.'), type: 'num' },
    { label: 'sq', onClick: () => scientificFunc('sq'), type: 'sci' },
    { label: '=', onClick: calculate, type: 'eq', icon: Equal },
  ];

  return (
    <div className="flex flex-col h-full bg-slate-900 text-white animate-in fade-in duration-500">
      {/* Display Area */}
      <div className="flex-1 flex flex-col justify-end p-6 md:p-12">
        <div className="flex justify-between items-center mb-4">
          <button 
            onClick={() => setIsDegree(!isDegree)}
            className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all border ${isDegree ? 'bg-purple-600 border-purple-400' : 'bg-slate-800 border-slate-700 text-slate-400'}`}
          >
            {isDegree ? 'DEG' : 'RAD'}
          </button>
          <div className="text-slate-500 text-xs font-mono uppercase tracking-widest">Scientific Mode</div>
        </div>
        
        <div className="text-right overflow-hidden">
          <div className="text-slate-500 text-lg font-mono mb-2 h-8 flex items-center justify-end truncate">
            {equation}
          </div>
          <div className="text-white text-6xl md:text-8xl font-light tracking-tighter truncate">
            {display}
          </div>
        </div>
      </div>

      {/* Keypad Area */}
      <div className="bg-slate-800/50 backdrop-blur-xl p-4 md:p-8 rounded-t-[3rem] shadow-[0_-20px_50px_rgba(0,0,0,0.3)]">
        <div className="max-w-xl mx-auto grid grid-cols-4 gap-3 md:gap-4">
          {buttons.map((btn, idx) => {
            const isOp = btn.type === 'op';
            const isSci = btn.type === 'sci';
            const isClear = btn.type === 'clear';
            const isEq = btn.type === 'eq';
            
            return (
              <button
                key={idx}
                onClick={btn.onClick}
                className={`
                  h-16 md:h-20 flex items-center justify-center rounded-2xl md:rounded-3xl text-xl font-medium transition-all active:scale-90
                  ${isClear ? 'bg-slate-700/50 text-rose-400 hover:bg-rose-500 hover:text-white' : ''}
                  ${isOp ? 'bg-slate-700 text-purple-400 hover:bg-slate-600' : ''}
                  ${btn.type === 'num' ? 'bg-slate-700/30 text-white hover:bg-slate-700' : ''}
                  ${isSci ? 'bg-slate-800/80 text-emerald-400 text-sm md:text-base hover:bg-slate-700' : ''}
                  ${isEq ? 'bg-purple-600 text-white shadow-xl shadow-purple-900/40 hover:bg-purple-500' : ''}
                `}
              >
                {btn.icon ? <btn.icon className="w-6 h-6" /> : btn.label}
              </button>
            );
          })}
        </div>
        <div className="w-12 h-1 bg-slate-700 mx-auto mt-6 rounded-full opacity-50"></div>
      </div>
    </div>
  );
};

export default ScientificCalculator;
