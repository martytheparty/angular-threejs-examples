import { 
  Component,
  inject
} from '@angular/core';
import { ControlsService } from '../../services/controls-service';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CameraData } from '../../interfaces';

@Component({
  selector: 'app-camera-panel-component',
  imports: [
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './camera-panel-component.html',
  styleUrl: './camera-panel-component.scss',
})
export class CameraPanelComponent {
    controlsService: ControlsService = inject(ControlsService);

    setPosition(value: string, type: 'x'|'y'|'z'): void {
      const cameras = this.controlsService.cameras();

      if(type === 'x') {
          cameras[this.controlsService.cameraSelectedIndex()].cameraX = parseFloat(value);
        } else if(type === 'y') {
          cameras[this.controlsService.cameraSelectedIndex()].cameraY = parseFloat(value);
        } else if(type === 'z') {
          cameras[this.controlsService.cameraSelectedIndex()].cameraZ = parseFloat(value);
        }

        this.controlsService.setCameras(cameras);
    }

    setLaPosition(value: string, type: 'x'|'y'|'z'): void {
        const cameras = this.controlsService.cameras();
        
        if(type === 'x') {
          cameras[this.controlsService.cameraSelectedIndex()].cameraLaX = parseFloat(value);
        } else if(type === 'y') {
          cameras[this.controlsService.cameraSelectedIndex()].cameraLaY = parseFloat(value);
        } else if(type === 'z') {
          cameras[this.controlsService.cameraSelectedIndex()].cameraLaZ = parseFloat(value);
        }

        this.controlsService.setCameras(cameras);
    }

    addCamera(): void{
      this.controlsService.addDefaultCamera();
    }

    setSelectedIndex(checked: boolean, index: number): void {
      if (checked){ 
        this.controlsService.setSelectedCamera(index);
      }
    }

    deleteCamera(deleteIndex: number): void {
       let cameras = this.controlsService.cameras();

       if (cameras.length < 2) {
        alert("At least one camera is required");
       } else if (deleteIndex === this.controlsService.cameraSelectedIndex()) {
        alert("You can not delete the checked camera");
       } else {
        cameras = cameras.filter( (camera: CameraData, index) => index !=  deleteIndex);

        if (deleteIndex < this.controlsService.cameraSelectedIndex()) {
          // Deleting a camera before the selected camera shifts its index down by one.
          const newIndex = this.controlsService.cameraSelectedIndex() - 1;
          this.controlsService.setSelectedCamera(newIndex);
        }

       }

       this.controlsService.setCameras(cameras);
    }

}
