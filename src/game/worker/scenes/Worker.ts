import { Scene } from 'phaser';

export class Worker extends Scene
{
    constructor ()
    {
        super('Worker');
    }

    create ()
    {
        const { width, height } = this.scale;

        const worker = this.add.image(width / 2, height, 'worker').setOrigin(0.5, 1);

        const maxHeight = height * 1.25;
        const maxWidth = width * 1.25;

        if (worker.height > maxHeight || worker.width > maxWidth)
        {
            const scale = Math.min(maxWidth / worker.width, maxHeight / worker.height);
            worker.setScale(scale);
        }
    }
}
