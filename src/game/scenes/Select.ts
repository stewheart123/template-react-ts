import { Scene } from 'phaser';
import { EventBus } from '../EventBus';

export class Select extends Scene
{
    constructor ()
    {
        super('Select');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(0x028af8);
        EventBus.emit('current-scene-ready', this);
    }
}
