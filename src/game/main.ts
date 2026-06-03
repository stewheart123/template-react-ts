import { Boot } from './scenes/Boot';
import { Preloader } from './scenes/Preloader';
import { ReactorBg } from './scenes/ReactorBg';
import { AUTO, Game } from 'phaser';
import { PHASE_COLORS } from './phaseColors';

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: 320,
    height: 500,
    parent: 'game-container',
    backgroundColor: `#${PHASE_COLORS.ready.toString(16).padStart(6, '0')}`,
    scene: [
        Boot,
        Preloader,
        ReactorBg
    ]
};

const StartGame = (parent: string) => {

    return new Game({ ...config, parent });

}

export default StartGame;
