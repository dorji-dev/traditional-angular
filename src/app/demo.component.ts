import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product, ProductsService } from './product.server';

@Component({
  selector: 'demo-component',
  templateUrl: 'demo.component.html',
  imports: [FormsModule],
})
export class DemoComponent implements OnInit {
  private productsService = inject(ProductsService);

  count = 0;
  firstName = 'John';
  lastName = 'Doe';
  timer = 0;
  products: Product[] = [];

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

  ngOnInit(): void {
    this.productsService.getProducts().subscribe((products) => {
      this.products = products.products;
    });
  }
}
