import { Display, GameObjects, Scene } from 'phaser';

import { EventBus } from '../EventBus';
import { spinModel, SpinModel } from '../models/SpinModel';

export class MainMenu extends Scene
{
    background: GameObjects.Image;
    logo: GameObjects.Image;
    title: GameObjects.Text;
    logoTween: Phaser.Tweens.Tween | null;

    constructor ()
    {
        super('MainMenu');
    }

    setRandomColour ()
    {
        const colour = Display.Color.RandomRGB().color;

        this.cameras.main.setBackgroundColor(colour);
        this.background.setTint(colour);
    }

    updateText () {
        this.title.text = `${spinModel.spins}`;
    }

    create ()
    {
        this.background = this.add.image(512, 384, 'background');

       // this.logo = this.add.image(512, 300, 'logo').setDepth(100);

        this.title = this.add.text(0, 0, `${spinModel.spins}`, {
            fontFamily: 'Arial Black', fontSize: 38, color: '#ffffff',
            stroke: '#000000', strokeThickness: 8,
            align: 'center'
        }).setOrigin(0).setDepth(100);

        EventBus.emit('current-scene-ready', this);
        console.warn("main emit");
    }


}
