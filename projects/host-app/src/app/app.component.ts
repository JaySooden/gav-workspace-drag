import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: false
})
export class AppComponent {
  title = 'host-app';
  quadrantContent: { [key: number]: string } = {};
  draggedItem: string = '';
  mfeTypes = [
    { id: 'todo-list', name: 'Todo List' },
    { id: 'engagements-list', name: 'Engagements List' }
  ];
  selectedMfe = this.mfeTypes[0].id;

  constructor(private router: Router) {}

  onDragStart(event: DragEvent) {
    this.draggedItem = 'MFE App';
    event.dataTransfer?.setData('text/plain', this.draggedItem);
    event.dataTransfer?.setData('mfe-type', this.selectedMfe);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  onDrop(event: DragEvent, quadrant: number) {
    event.preventDefault();
    const data = event.dataTransfer?.getData('text/plain');
    const mfeType = event.dataTransfer?.getData('mfe-type') || 'todo-list';
    
    if (data === 'MFE App') {
      // Mark this quadrant as having content
      this.quadrantContent[quadrant] = mfeType;
      
      // Load the MFE app in the appropriate quadrant outlet
      this.loadMfeInQuadrant(mfeType, quadrant);
    }
  }

  loadMfeInQuadrant(mfeType: string, quadrant: number) {
    // Create a unique outlet name for each quadrant
    const outletName = `quadrant${quadrant}`;
    
    // Navigate to the MFE module through the named outlet
    this.router.navigate([{
      outlets: {
        [outletName]: ['mfe', mfeType]
      }
    }]);
  }
}
