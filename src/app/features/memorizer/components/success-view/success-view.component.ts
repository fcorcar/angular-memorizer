import { Component, output } from '@angular/core';

@Component({
  selector: 'app-success-view',
  imports: [],
  templateUrl: './success-view.component.html',
})
export class SuccessViewComponent {
  reset = output();

  onReset() {
    this.reset.emit();
  }
}
