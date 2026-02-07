import { Component, signal, computed } from '@angular/core';
import { StudySetupComponent } from "../../components/study-setup/study-setup.component";
import { GameAreaComponent } from "../../components/game-area/game-area.component";
import { SuccessViewComponent } from '../../components/success-view/success-view.component';

@Component({
  selector: 'app-study-page',
  imports: [StudySetupComponent, GameAreaComponent, SuccessViewComponent],
  templateUrl: './study-page.component.html',
})
export default class StudyPageComponent {

  gameStatus = signal<'SETUP' | 'GAME' | 'WIN'>('SETUP'); // Estados
  targetText = signal(''); // El texto original que queremos aprender
  userInput = signal('');  // Lo que el usuario esta escribiendo ahora
  progress = computed(() => { // Progreso
    if (this.targetText().length === 0) return 0;
    return (this.userInput().length / this.targetText().length) * 100;
  });


  // ACCIONES
  startGame() {
    if (this.targetText().trim().length > 0) {
      this.gameStatus.set('GAME');
      this.userInput.set('');
    }
  }

  resetGame() {
    this.gameStatus.set('SETUP');
    this.targetText.set('');
    this.userInput.set('');
  }

  onType() {
    const currentInput = this.userInput();
    const originalText = this.targetText();

    if (!originalText.startsWith(currentInput)) {
      // ¡ERROR!
      setTimeout(() => {
        this.userInput.set('');
      }, 100);

    } else {
      // ¡BIEN!
      if (currentInput.length === originalText.length) {
        this.gameStatus.set('WIN');
      }
    }
  }
}
