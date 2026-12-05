import { 
  Component,
  inject
} from '@angular/core';
import { ControlsService } from '../../services/controls-service';

@Component({
  selector: 'app-camera-panel-component',
  imports: [],
  templateUrl: './camera-panel-component.html',
  styleUrl: './camera-panel-component.scss',
})
export class CameraPanelComponent {
    controlsService: ControlsService = inject(ControlsService);

    setPosition(value: string, type: 'x'|'y'|'z'): void {
        if(type === 'x') {
          this.controlsService.setCameraXPosition(parseFloat(value));
        } else if(type === 'y') {
          this.controlsService.setCameraYPosition(parseFloat(value));
        } else if(type === 'z') {
          this.controlsService.setCameraZPosition(parseFloat(value));
        }
    }

    setLaPosition(value: string, type: 'x'|'y'|'z'): void {
        if(type === 'x') {
          this.controlsService.setCameraLaXPosition(parseFloat(value));
        } else if(type === 'y') {
          this.controlsService.setCameraLaYPosition(parseFloat(value));
        } else if(type === 'z') {
          this.controlsService.setCameraLaZPosition(parseFloat(value));
        }
    }

}
