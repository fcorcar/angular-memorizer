import { Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game-area',
  imports: [FormsModule],
  templateUrl: './game-area.component.html',
})
export class GameAreaComponent {

  reset = output();
  input = output();
  progress = input.required<number>();
  targetText = input.required<string>();
  userInput = model.required<string>();

  onReset() {
    // Avisamos al padre
    this.reset.emit();
  }

  onInputChange(newValue: string) {
    // Actualizamos el valot y avisamos al padre
    this.userInput.set(newValue);
    this.input.emit();
  }
}
