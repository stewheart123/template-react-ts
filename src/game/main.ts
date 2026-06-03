import { Boot } from './scenes/Boot';
import { GameOver } from './scenes/GameOver';
import { Preloader } from './scenes/Preloader';
import { Ready } from './scenes/Ready';
import { RoundComplete } from './scenes/RoundComplete';
import { Select } from './scenes/Select';
import { AUTO, Game } from 'phaser';

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: 320,
    height: 500,
    parent: 'game-container',
    backgroundColor: '#028af8',
    scene: [
        Boot,
        Preloader,
        Ready,
        Select,
        GameOver,
        RoundComplete
    ]
};

const StartGame = (parent: string) => {

    return new Game({ ...config, parent });

}

export default StartGame;
