import { Component, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-study-setup',
  imports: [FormsModule],
  templateUrl: './study-setup.component.html',
})
export class StudySetupComponent {
  start = output();
  text = model.required<string>();

  onStart() {
    // Avisamos al padre
    this.start.emit();
  }
}
