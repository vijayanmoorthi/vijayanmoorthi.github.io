
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import "./TerminalLoader.css";

const messages = [
    "Preparing workspace...",
    "Loading profile...",
    "Organizing projects...",
    // "Loading experience...",
    "Almost ready...",
    "Welcome to my portfolio!"
];

export default function TerminalLoader({ onComplete }) {
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(true);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const duration = 2000;
        const interval = 30;
        const steps = duration / interval;
        let step = 0;

        const timer = setInterval(() => {
            step++;

            const value = Math.min(
                Math.round((step / steps) * 100),
                100
            );

            setProgress(value);

            const index = Math.min(
                Math.floor((value / 100) * messages.length),
                messages.length - 1
            );

            setMessageIndex(index);

            if (value >= 100) {
                clearInterval(timer);

                setTimeout(() => {
                    setVisible(false);
                    onComplete?.();
                }, 400);
            }
        }, interval);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    className="terminal-loader"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <motion.div
                        className="terminal-window"
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <div className="terminal-header">
                            <div className="terminal-dots">
                                <span className="red" />
                                <span className="yellow" />
                                <span className="green" />
                            </div>

                            <span className="terminal-title">
                                portfolio — welcome
                            </span>
                        </div>

                        <div className="terminal-body">
                            <div className="terminal-command">
                                <span className="terminal-user">
                                    visitor@portfolio
                                </span>
                                <span className="terminal-path">:~$</span>
                                <span className="terminal-text">
                                    Welcome
                                </span>
                                <span className="cursor">_</span>
                            </div>

                            <h2 className="terminal-heading">
                                Initializing Experience...
                            </h2>

                            <div className="terminal-output">
                                {messages.slice(0, messageIndex + 1).map(
                                    (message, index) => (
                                        <motion.p
                                            key={index}
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                        >
                                            <span className="success">✓</span>
                                            {" "}{message}
                                        </motion.p>
                                    )
                                )}
                            </div>

                            <div className="terminal-progress">
                                <div className="progress-info">
                                    <span>LOADING</span>
                                    <span>{progress}%</span>
                                </div>

                                <div className="progress-track">
                                    <motion.div
                                        className="progress-fill"
                                        animate={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>

                            <div className="terminal-footer">
                                <span>WELCOME TO MY PORTFOLIO</span>
                                <span className="blink">_</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
