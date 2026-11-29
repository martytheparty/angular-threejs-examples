import { Component, inject } from '@angular/core';
import { ControlsService } from '../../services/controls-service';
import { GeometryClass, GeometryType } from '../../classes/geometry/geometry-class';

@Component({
  selector: 'app-geometry-panel-component',
  imports: [],
  templateUrl: './geometry-panel-component.html',
  styleUrl: './geometry-panel-component.scss',
})
export class GeometryPanelComponent {
    GeometryClass = GeometryClass;
    controlsService: ControlsService = inject(ControlsService);

  selectGeometry(event: Event): void {
    const geometry = (event.target as HTMLSelectElement).value as GeometryType;
    this.controlsService.setSelectedGeometry(geometry);
  }

}
