import { useRef } from 'react';
import { IRefPhaserGame, PhaserGame } from './PhaserGame';
import { MainMenu } from './game/scenes/MainMenu';
import { EventBus } from './game/EventBus';

function App()
{

    //  References to the PhaserGame component (game and scene are exposed)
    const phaserRef = useRef<IRefPhaserGame | null>(null);


    const handleSpin = () =>
    {
        const scene = phaserRef.current?.scene;
        
        if (scene instanceof MainMenu)
            {
            EventBus.emit('test-emit');
            scene.setRandomColour();
            scene.updateText();
            
        }
    };

    return (
        <div id="app">
            <PhaserGame ref={phaserRef} />
             
            <div className="spin-controls" onClick={handleSpin}>
                spin
            </div>
        </div>
    )
}

export default App
