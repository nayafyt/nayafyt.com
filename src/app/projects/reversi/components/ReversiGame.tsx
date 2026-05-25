"use client";

import { useState, useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import ReversiBoard from "./ReversiBoard";
import ReversiGameSetup from "./ReversiGameSetup";
import { GameService } from "@/lib/reversi/GameService";
import type { GameState, GameConfig } from "@/lib/reversi/types";

const TECH_STACK = ["React", "TypeScript", "Minimax Algorithm", "JavaScript Game Logic", "Tailwind CSS"];

function HowToPlayModal({ onClose }: { onClose: () => void }) {
    return (
        <div className="info-modal" onClick={onClose}>
            <div className="info-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="info-modal-close" onClick={onClose}>×</button>
                <div className="info-section-text">
                    <h2>How to Play</h2>
                    <p><strong>Objective:</strong> Capture your opponent&apos;s pieces by trapping them between your own discs.</p>
                    <p><strong>Gameplay:</strong> Click to place your disc on the board. Valid moves are highlighted. The player with the most pieces when no more moves are available wins.</p>
                    <p><strong>Difficulty:</strong> Choose from Easy, Medium, or Hard AI opponents using minimax search with heuristic board evaluation.</p>
                </div>
            </div>
        </div>
    );
}

export default function ReversiGame() {
    const [gameService, setGameService] = useState<GameService | null>(null);
    const [gameState, setGameState] = useState<GameState | null>(null);
    const [gameStarted, setGameStarted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showHowToPlay, setShowHowToPlay] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        containerRef.current?.scrollIntoView({ block: "center" });
    }, []);

    const handleStartGame = (playerColor: "W" | "B", level: number) => {
        setIsLoading(true);
        setTimeout(() => {
            const service = new GameService();
            const config: GameConfig = { playerColor, level };
            setGameService(service);
            setGameState(service.newGame(config));
            setGameStarted(true);
            setIsLoading(false);
        }, 100);
    };

    const handleCellClick = (row: number, col: number) => {
        if (!gameService || !gameState || gameState.gameOver || isLoading) return;

        setIsLoading(true);
        setTimeout(() => {
            setGameState(gameService.playerMove(row, col));
            setIsLoading(false);
        }, 100);
    };

    const handleNewGame = () => {
        setGameStarted(false);
        setGameState(null);
        setGameService(null);
    };

    if (!gameStarted || !gameState) {
        return (
            <div className="reversi-container" ref={containerRef}>
                <div className="reversi-page-content">
                    <div className="reversi-header">
                        <h1 className="reversi-title">Reversi</h1>
                        <p className="reversi-description">
                            Play Reversi (also known as Othello) online against an intelligent computer opponent. Choose your difficulty level and enjoy a classic strategy board game with a modern twist.
                        </p>
                    </div>

                    <div className="reversi-game-init">
                        <ReversiBoard
                            board={Array(8).fill(Array(8).fill(0))}
                            availableMoves={[]}
                            onCellClick={() => { }}
                            disabled={true}
                        />
                    </div>

                    <button
                        className="help-button"
                        onClick={() => setShowHowToPlay(true)}
                        title="How to Play"
                    >
                        ?
                    </button>

                    <div className="setup-overlay">
                        <ReversiGameSetup onStartGame={handleStartGame} isLoading={isLoading} />
                    </div>

                    <div className="tech-stack-section">
                        <h2>Tech Stack</h2>
                        <div className="tech-stack-list">
                            {TECH_STACK.map((tech) => (
                                <span key={tech} className="tech-badge">{tech}</span>
                            ))}
                        </div>
                    </div>

                    {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
                </div>
            </div>
        );
    }

    const playerColor = gameState.playerColor === "B" ? "⚫ Black" : "⚪ White";
    const computerColor = gameState.playerColor === "B" ? "⚪ White" : "⚫ Black";
    const playerScore = gameState.playerColor === "B" ? gameState.blackCount : gameState.whiteCount;
    const computerScore = gameState.playerColor === "B" ? gameState.whiteCount : gameState.blackCount;
    const statusText = gameState.gameOver ? "Game Over" : "Your Turn";

    return (
        <div className="reversi-container" ref={containerRef}>
            <div className="reversi-game">
                <div className="game-info">
                    <div className="info-section">
                        <div className="player-info">
                            <span className="player-label">You</span>
                            <span className="player-color">{playerColor}</span>
                            <span className="player-score">{playerScore}</span>
                        </div>
                        <div className="vs">vs</div>
                        <div className="player-info">
                            <span className="player-label">Computer</span>
                            <span className="player-color">{computerColor}</span>
                            <span className="player-score">{computerScore}</span>
                        </div>
                    </div>

                    <div className="status-section">
                        <div className="status">
                            <p className="status-text">{statusText}</p>
                            {gameState.message && (
                                <p className="status-message">{gameState.message}</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="board-container">
                    <button
                        className="help-button"
                        onClick={() => setShowHowToPlay(true)}
                        title="How to Play"
                    >
                        ?
                    </button>
                    <ReversiBoard
                        board={gameState.board}
                        availableMoves={gameState.availableMoves}
                        lastMove={gameState.lastMove}
                        onCellClick={handleCellClick}
                        disabled={isLoading || gameState.gameOver}
                    />
                </div>

                {gameState.gameOver && (
                    <div className="game-over">
                        <div className="game-over-content">
                            <h2 className="game-over-title">
                                {gameState.winner === "Draw"
                                    ? "Draw!"
                                    : gameState.winner === gameState.playerColor
                                        ? "You Win! 🎉"
                                        : "Computer Wins!"}
                            </h2>
                            <p className="game-over-score">
                                You: {playerScore} | Computer: {computerScore}
                            </p>
                            <button onClick={handleNewGame} className="new-game-button">
                                <RotateCcw size={18} />
                                Play Again
                            </button>
                        </div>
                    </div>
                )}

                <button onClick={handleNewGame} className="new-game-button">
                    <RotateCcw size={18} />
                    New Game
                </button>

                {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
            </div>
        </div>
    );
}
