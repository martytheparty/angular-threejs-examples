import { 
    Service,
    signal,
    Signal,
    WritableSignal
} from '@angular/core';

@Service()
export class SimpleMsgService {
    private _pauseSignal: WritableSignal<boolean> = signal(false);
    public pauseSignal: Signal<boolean> = this._pauseSignal.asReadonly();

    togglePause(): void {
        this._pauseSignal.update( (currentState: boolean) => !currentState );
    }
}
