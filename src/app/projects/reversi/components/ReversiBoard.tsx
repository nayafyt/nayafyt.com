"use client";

import { BLACK, WHITE, type Move } from "@/lib/reversi/types";

interface ReversiBoardProps {
    board: number[][];
    availableMoves: Move[];
    lastMove?: Move;
    onCellClick: (row: number, col: number) => void;
    disabled: boolean;
}

export default function ReversiBoard({
    board,
    availableMoves,
    lastMove,
    onCellClick,
    disabled,
}: ReversiBoardProps) {
    const isAvailable = (r: number, c: number) =>
        availableMoves.some(({ row: mr, col: mc }) => mr === r && mc === c);

    const isLastMove = (r: number, c: number) =>
        lastMove?.row === r && lastMove?.col === c;

    return (
        <div className="reversi-board">
            {board.map((row, r) =>
                row.map((cell, c) => {
                    const available = isAvailable(r, c);
                    const classNames = [
                        "reversi-cell",
                        available && !disabled ? "available" : "",
                        isLastMove(r, c) ? "last-move" : "",
                    ]
                        .filter(Boolean)
                        .join(" ");

                    return (
                        <div
                            key={`${r}-${c}`}
                            className={classNames}
                            onClick={() => available && !disabled && onCellClick(r, c)}
                        >
                            {cell === BLACK && <div className="disc black" />}
                            {cell === WHITE && <div className="disc white" />}
                        </div>
                    );
                })
            )}
        </div>
    );
}
