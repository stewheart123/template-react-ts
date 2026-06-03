import { forwardRef, useEffect, useLayoutEffect, useRef } from 'react';
import StartGame from './game/main';
import { EventBus } from './game/EventBus';
import { ReactorPhase } from './game/models/ReactorModel';

export interface IRefPhaserGame
{
    game: Phaser.Game | null;
    scene: Phaser.Scene | null;
}

interface IProps
{
    currentActiveScene?: (scene_instance: Phaser.Scene) => void
}

const PHASE_SCENE: Record<ReactorPhase, string> = {
    ready: 'Ready',
    select: 'Select',
    gameover: 'GameOver',
    roundComplete: 'RoundComplete',
};

export const PhaserGame = forwardRef<IRefPhaserGame, IProps>(function PhaserGame({ currentActiveScene }, ref)
{
    const game = useRef<Phaser.Game | null>(null!);

    useLayoutEffect(() =>
    {
        if (game.current === null)
        {

            game.current = StartGame("game-container");

            if (typeof ref === 'function')
            {
                ref({ game: game.current, scene: null });
            } else if (ref)
            {
                ref.current = { game: game.current, scene: null };
            }

        }

        return () =>
        {
            if (game.current)
            {
                game.current.destroy(true);
                if (game.current !== null)
                {
                    game.current = null;
                }
            }
        }
    }, [ref]);

    useEffect(() =>
    {
        EventBus.on('current-scene-ready', (scene_instance: Phaser.Scene) =>
        {
            if (currentActiveScene && typeof currentActiveScene === 'function')
            {
                currentActiveScene(scene_instance);
            }

            if (typeof ref === 'function')
            {
                ref({ game: game.current, scene: scene_instance });
            } else if (ref)
            {
                ref.current = { game: game.current, scene: scene_instance };
            }
        });

        EventBus.on('reactor-phase', (phase: ReactorPhase) =>
        {
            if (game.current)
            {
                game.current.scene.start(PHASE_SCENE[phase]);
            }
        });

        return () =>
        {
            EventBus.removeListener('current-scene-ready');
            EventBus.removeListener('reactor-phase');
        }
    }, [currentActiveScene, ref]);

    return (
        <div id="game-container"></div>
    );

});
