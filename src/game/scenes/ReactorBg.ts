import { Scene } from 'phaser';
import { EventBus } from '../EventBus';
import { ReactorPhase } from '../models/ReactorModel';
import { PHASE_COLORS } from '../phaseColors';

export class ReactorBg extends Scene
{
    private onPhase = (phase: ReactorPhase) =>
    {
        this.cameras.main.setBackgroundColor(PHASE_COLORS[phase]);
    };

    constructor ()
    {
        super('ReactorBg');
    }

    create ()
    {
        this.cameras.main.setBackgroundColor(PHASE_COLORS.ready);
        EventBus.on('reactor-phase', this.onPhase);
        EventBus.emit('current-scene-ready', this);
    }

    shutdown ()
    {
        EventBus.removeListener('reactor-phase', this.onPhase);
    }
}
