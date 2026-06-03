import { useLayoutEffect, useRef } from 'react';
import StartWorkerGame from './game/worker/main';

export function WorkerGame()
{
    const game = useRef<Phaser.Game | null>(null);

    useLayoutEffect(() =>
    {
        if (game.current === null)
        {
            game.current = StartWorkerGame('worker-container');
        }

        return () =>
        {
            if (game.current)
            {
                game.current.destroy(true);
                game.current = null;
            }
        };
    }, []);

    return (
        <div className="worker-column">
            <div id="worker-container" />
        </div>
    );
}
