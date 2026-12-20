import { 
  Component,
  inject,
  Signal,
  signal,
  WritableSignal,
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSliderModule } from '@angular/material/slider';
import { MatButtonModule } from '@angular/material/button';

import { ClockService } from '../../services/clock-service';
import { SimpleMsgService } from '../../services/simple-msg';
import { CdkDrag, CdkDragHandle } from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-clock-component',
  imports: [
    FormsModule,
    MatInputModule,
    MatSelectModule,
    MatFormFieldModule,
    MatButtonModule,
    MatSliderModule,
    CdkDrag,
    CdkDragHandle
],
  templateUrl: './clock-component.html',
  styleUrl: './clock-component.scss',
})
export class ClockComponent {

  clockService: ClockService = inject(ClockService);
  time: WritableSignal<number> = signal<number>(0);
  simpleMsgService: SimpleMsgService = inject(SimpleMsgService);

  times: string[] = ['seconds', '10s of seconds', '100s of seconds', 'milliseconds'];
  timeInc: TimeIncrements = "seconds"

  private _maxValue: WritableSignal<number> = signal<number>(10);
  maxValue: Signal<number> = this._maxValue.asReadonly();

  constructor() {
    setInterval( () => {
      let time = this.clockService.getElapsedSeconds();

      if (this.timeInc === '10s of seconds') {
        time = this.clockService.getElapsedTensSeconds();
      } else if (this.timeInc === '100s of seconds') {
        time = this.clockService.getElapsedHundredsSeconds();
      } else if (this.timeInc === 'milliseconds') {
        time = this.clockService.getElapsedMilliseconds();
      }

      this.time.set(time);
    }, 100 );
  }


  setTimeInc(timeInc: MatSelectChange<TimeIncrements>): void {
    console.log(timeInc.value);
    this.timeInc = timeInc.value;
    if (this.timeInc === 'seconds') this._maxValue.set(1 * this.clockService.getPeriod()); 
    if (this.timeInc === '10s of seconds') this._maxValue.set(10 * this.clockService.getPeriod()); 
    if (this.timeInc === '100s of seconds') this._maxValue.set(100 * this.clockService.getPeriod()); 
    if (this.timeInc === 'milliseconds') this._maxValue.set(1000 * this.clockService.getPeriod()); 
  }

  updatePauseValue(event: HTMLInputElement): void {
    console.log("event", event.value);
    const divisor = this.getDivisor();
    this.clockService.setPausedTime((event.value as unknown as number)/divisor)
  }

  getDivisor(): number {
    let divisor = 1;
    // if (this.timeInc === 'seconds') divisor = 1; 
    if (this.timeInc === '10s of seconds') divisor = 10; 
    if (this.timeInc === '100s of seconds') divisor = 100; 
    if (this.timeInc === 'milliseconds') divisor = 1000; 
    return divisor;
  }

  getDisplayDivisor(): number {
    let divisor = 1000;
    // if (this.timeInc === 'seconds') divisor = 1000; 
    if (this.timeInc === '10s of seconds') divisor = 100; 
    if (this.timeInc === '100s of seconds') divisor = 10; 
    if (this.timeInc === 'milliseconds') divisor = 1; 

    return divisor
  }
}

type TimeIncrements = 'seconds' | '10s of seconds' | '100s of seconds' | 'milliseconds';
