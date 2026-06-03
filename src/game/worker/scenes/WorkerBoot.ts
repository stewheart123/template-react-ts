import { Scene } from 'phaser';

export class WorkerBoot extends Scene
{
    constructor ()
    {
        super('WorkerBoot');
    }

    preload ()
    {
        this.load.setPath('assets');
        this.load.image('worker', 'worker.png');
    }

    create ()
    {
        this.scene.start('Worker');
    }
}
