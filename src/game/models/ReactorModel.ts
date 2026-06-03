export type ReactorPhase = 'ready' | 'select' | 'gameover' | 'roundComplete';

export type ClickResult = 'ok' | 'win' | 'lose' | 'ignored';

export const GRID_SIZE = 25;
export const INITIAL_CORES_TO_FIX = 3;
export const MAX_CORES_TO_FIX = GRID_SIZE - 1;

export class ReactorModel {
    reactoCores: number[] = Array(GRID_SIZE).fill(0);
    coresToFix: number = INITIAL_CORES_TO_FIX;
    phase: ReactorPhase = 'ready';
    fixedCount: number = 0;

    resetToReady(): void {
        this.phase = 'ready';
        this.fixedCount = 0;
        this.reactoCores = Array(GRID_SIZE).fill(0);
    }

    resetGame(): void {
        this.coresToFix = INITIAL_CORES_TO_FIX;
        this.resetToReady();
    }

    bumpDifficulty(): void {
        this.coresToFix = Math.min(this.coresToFix + 2, MAX_CORES_TO_FIX);
    }

    willBumpDifficulty(): boolean {
        return this.coresToFix < MAX_CORES_TO_FIX;
    }

    startRound(): void {
        this.reactoCores = Array(GRID_SIZE).fill(0);
        this.placeMines(this.coresToFix);
        this.fixedCount = 0;
        this.phase = 'select';
    }

    placeMines(count: number): void {
        const indices = Array.from({ length: GRID_SIZE }, (_, i) => i);

        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indices[i], indices[j]] = [indices[j], indices[i]];
        }

        for (let i = 0; i < count; i++) {
            this.reactoCores[indices[i]] = 1;
        }
    }

    clickCore(index: number): ClickResult {
        if (this.phase !== 'select') {
            return 'ignored';
        }

        const value = this.reactoCores[index];

        if (value === 2) {
            return 'ignored';
        }

        if (value === 1) {
            this.phase = 'gameover';
            return 'lose';
        }

        this.reactoCores[index] = 2;
        this.fixedCount++;

        if (this.fixedCount === this.coresToFix) {
            this.phase = 'roundComplete';
            return 'win';
        }

        return 'ok';
    }
}

export const reactorModel = new ReactorModel();
