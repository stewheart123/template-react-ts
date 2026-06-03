import { Scene } from 'phaser';
import { EventBus } from '../EventBus';

export class GameOver extends Scene
{
    constructor ()
    {
        super('GameOver');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0xcc2222);
        EventBus.emit('current-scene-ready', this);
    }
}
