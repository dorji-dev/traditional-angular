import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'demo-component',
  templateUrl: 'demo.component.html',
  imports: [FormsModule],
})
export class DemoComponent {
  count = 0;
  firstName = 'John';
  lastName = 'Doe';
  timer = 0;

  @Input({ required: true })
  inputValue = '';

  @Output()
  notifyParent = new EventEmitter<string>();

  increment() {
    this.count++;
  }

  decrement() {
    this.count--;
  }

  get fullName() {
    return `${this.firstName} ${this.lastName}`;
  }

  startCounter() {
    setTimeout(() => {
      this.timer++;
    }, 1000);
  }
}
