import asyncio
import chess
import chess.engine

async def get_best_move(fen: str, time_limit=0.1) -> str:
    # Launch Stockfish engine
    transport, engine = await chess.engine.popen_uci(
        r"C:\Users\Manideep S\Downloads\stockfish-windows-x86-64-avx2\stockfish\stockfish-windows-x86-64-avx2.exe"
    )
    
    try:
        board = chess.Board(fen)
        if board.is_game_over():
            return "Game over: no legal moves."

        result = await engine.play(board, chess.engine.Limit(time=time_limit))
        return result.move.uci()

    finally:
        await engine.quit()

# Example usage
if __name__ == "__main__":
    fen = "rnb1k1nr/pppp1ppp/2q5/3p4/1b6/2N3P1/PPP1BP1P/R1BQ1BK1 w - - 0 1"  # Black to move
    move = asyncio.run(get_best_move(fen))
    print(f"Best move: {move}")