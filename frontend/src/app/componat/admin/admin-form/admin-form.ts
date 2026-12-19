
import { Component, effect, input, output, signal } from '@angular/core';

import {
  form,
  FormField,
  min,
  minLength,
  required,
  submit,
} from '@angular/forms/signals';

import { ProdutModel } from '../../../model/apiresponse';

@Component({
  selector: 'app-admin-form',
  imports: [FormField],
  templateUrl: './admin-form.html',
  styleUrl: './admin-form.css',
})
export class AdminForm {

  productmodel = signal<Omit<ProdutModel, 'image' | '_id' | 'slug'>>({
    name: '',
    price: 0,
    category: '',
    describtion: '',
  });

  // Form Schema & Validation
  productForm = form(this.productmodel, (schema) => {

    required(schema.name, {
      message: 'Product name is required.',
    });

    minLength(schema.name, 3, {
      message: 'Product name must be at least 3 characters.',
    });

    min(schema.price, 1, {
      message: 'Price must be at least 1.',
    });

    required(schema.category, {
      message: 'Category is required.',
    });

    required(schema.describtion, {
      message: 'Description is required.',
    });

    minLength(schema.describtion, 30, {
      message: 'Description must be at least 30 characters.',
    });

  });

  imageFile = signal<File | null>(null);

  imageErorr = signal('');
  imagePreviwe = signal('');

  submitImage = output<FormData>();

  product = input<ProdutModel | undefined>();

  constructor() {
    effect(() => {
      const product = this.product();

      if (product) {
        this.productmodel.set({
          name: product.name,
          price: product.price,
          category: product.category,
          describtion: product.describtion,
        });

        this.imageFile.set(null);
        this.imageErorr.set('');

        this.imagePreviwe.set(product.image?.url ?? '');
      }
    });
  }

  submitproduct(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.imageErorr.set('Only images are allowed.');
      input.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.imageErorr.set('Image must be less than 5MB.');
      input.value = '';
      return;
    }

    this.imageFile.set(file);
    this.imageErorr.set('');
    this.imagePreviwe.set(URL.createObjectURL(file));
  }

  OnSubmitForm(event: SubmitEvent) {
    event.preventDefault();

    submit(this.productForm, async (res) => {

      const productData = res().value();

      const image = this.imageFile();

      if (!image) {
        this.imageErorr.set('Image must be included.');
        return;
      }

      const finalProduct = new FormData();

      finalProduct.append('name', productData.name);
      finalProduct.append('price', String(productData.price));
      finalProduct.append('category', productData.category);
      finalProduct.append('describtion', productData.describtion);
      finalProduct.append('image', image);

      this.submitImage.emit(finalProduct);
    });
  }
}
