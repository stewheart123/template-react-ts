import { AUTO, Game } from 'phaser';
import { Worker } from './scenes/Worker';
import { WorkerBoot } from './scenes/WorkerBoot';

export const WORKER_PANEL_WIDTH = 240;
export const WORKER_PANEL_HEIGHT = 500;

const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: WORKER_PANEL_WIDTH,
    height: WORKER_PANEL_HEIGHT,
    parent: 'worker-container',
    transparent: true,
    scene: [
        WorkerBoot,
        Worker
    ]
};

const StartWorkerGame = (parent: string) => {
    return new Game({ ...config, parent });
};

export default StartWorkerGame;
