import { useCallback, useEffect, useState } from 'react';
import { PhaserGame } from './PhaserGame';
import { Worker } from './Worker';
import { EventBus } from './game/EventBus';
import { ReactorCore } from './reactorCore';
import { reactorModel, ReactorPhase, MAX_CORES_TO_FIX } from './game/models/ReactorModel';

function App()
{
    const [phase, setPhase] = useState<ReactorPhase>(reactorModel.phase);
    const [cores, setCores] = useState<number[]>(() => [...reactorModel.reactoCores]);
    const [fixedCount, setFixedCount] = useState(reactorModel.fixedCount);
    const [coresToFix, setCoresToFix] = useState(reactorModel.coresToFix);

    const syncFromModel = useCallback(() => {
        setPhase(reactorModel.phase);
        setCores([...reactorModel.reactoCores]);
        setFixedCount(reactorModel.fixedCount);
        setCoresToFix(reactorModel.coresToFix);
    }, []);

    const emitPhase = useCallback((nextPhase: ReactorPhase) => {
        EventBus.emit('reactor-phase', nextPhase);
    }, []);

    useEffect(() => {
        reactorModel.resetGame();
        syncFromModel();
        emitPhase('ready');
    }, [syncFromModel, emitPhase]);

    const handleStart = () => {
        reactorModel.startRound();
        syncFromModel();
        emitPhase('select');
    };

    const handlePlayAgain = () => {
        if (phase === 'roundComplete') {
            reactorModel.bumpDifficulty();
            reactorModel.resetToReady();
        } else {
            reactorModel.resetGame();
        }
        syncFromModel();
        emitPhase('ready');
    };

    const handleCoreClick = (index: number) => {
        const result = reactorModel.clickCore(index);
        syncFromModel();

        if (result === 'lose') {
            emitPhase('gameover');
        } else if (result === 'win') {
            emitPhase('roundComplete');
        }
    };

    const rodsDisabled = phase !== 'select';

    return (
        <div id="app" className="app-shell">
            <div className="game-column">
                <PhaserGame />

                <div className="game-status">
                <p className="game-status__cores-to-fix">
                    Cores to test: <strong>{coresToFix}</strong>
                </p>

                {phase === 'ready' && (
                    <>
                        <p>Press Start to begin</p>
                        <button type="button" className="game-status__btn" onClick={handleStart}>
                            Start
                        </button>
                    </>
                )}
                {phase === 'select' && (
                    <p>
                        Avoid broken cores — progress ({fixedCount}/{coresToFix})
                    </p>
                )}
                {phase === 'gameover' && (
                    <>
                        <p>Game over — you hit a broken core!!!</p>
            
                        <button type="button" className="game-status__btn" onClick={handlePlayAgain}>
                            Play again
                        </button>
                    </>
                )}
                {phase === 'roundComplete' && (
                    <>
                        <p>Round complete!</p>
                        {reactorModel.willBumpDifficulty() ? (
                            <p className="game-status__next-round">
                                Next round: {coresToFix + 2} cores to test
                            </p>
                        ) : (
                            <p className="game-status__next-round">
                                Max difficulty reached ({MAX_CORES_TO_FIX} cores)
                            </p>
                        )}
                        <button type="button" className="game-status__btn" onClick={handlePlayAgain}>
                            Play again
                        </button>
                    </>
                )}
                </div>

                <div className="rod-container__master">
                    <div className="rod-container__row">
                        {cores.map((value, index) => (
                            <ReactorCore
                                key={index}
                                index={index}
                                value={value}
                                phase={phase}
                                disabled={rodsDisabled}
                                onClick={handleCoreClick}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <Worker />
            <img className="pripyat-logo" src="/assets/pripyat.png" alt="" />
        </div>
    );
}

export default App;
