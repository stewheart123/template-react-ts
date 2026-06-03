import { ReactorPhase } from './game/models/ReactorModel';

interface ReactorCoreProps {
    index: number;
    value: number;
    phase: ReactorPhase;
    disabled: boolean;
    onClick: (index: number) => void;
}

function getRodClassName(value: number, phase: ReactorPhase): string {
    if (value === 2) {
        return 'rod-container__rod rod--fixed';
    }

    if (phase === 'gameover' && value === 1) {
        return 'rod-container__rod rod--trap';
    }

    return 'rod-container__rod';
}

export const ReactorCore = ({ index, value, phase, disabled, onClick }: ReactorCoreProps) => {
    const className = getRodClassName(value, phase);

    return (
        <div
            className={className}
            onClick={() => !disabled && onClick(index)}
            role="button"
            aria-disabled={disabled}
        />
    );
};
