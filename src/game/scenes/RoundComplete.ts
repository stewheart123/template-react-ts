import { Scene } from 'phaser';
import { EventBus } from '../EventBus';

export class RoundComplete extends Scene
{
    constructor ()
    {
        super('RoundComplete');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0x22aa44);
        EventBus.emit('current-scene-ready', this);
    }
}
