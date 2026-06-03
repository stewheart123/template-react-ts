import { Scene } from 'phaser';
import { EventBus } from '../EventBus';

export class Ready extends Scene
{
    constructor ()
    {
        super('Ready');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0x2a4a6e);
        EventBus.emit('current-scene-ready', this);
    }
}
