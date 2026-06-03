import { useCallback, useEffect, useState } from 'react';
import { PhaserGame } from './PhaserGame';
import { EventBus } from './game/EventBus';
import { ReactorCore } from './reactorCore';
import { reactorModel, ReactorPhase } from './game/models/ReactorModel';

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
        reactorModel.resetToReady();
        syncFromModel();
        emitPhase('ready');
    }, [syncFromModel, emitPhase]);

    const handleStart = () => {
        reactorModel.startRound();
        syncFromModel();
        emitPhase('select');
    };

    const handlePlayAgain = () => {
        reactorModel.resetToReady();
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
        <div id="app">
            <PhaserGame />

            <div className="game-status">
                <p className="game-status__cores-to-fix">
                    Cores to fix: <strong>{coresToFix}</strong>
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
                        Avoid traps — progress ({fixedCount}/{coresToFix})
                    </p>
                )}
                {phase === 'gameover' && (
                    <>
                        <p>Game over — you hit a trap</p>
                        <button type="button" className="game-status__btn" onClick={handlePlayAgain}>
                            Play again
                        </button>
                    </>
                )}
                {phase === 'roundComplete' && (
                    <>
                        <p>Round complete!</p>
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
    );
}

export default App;
