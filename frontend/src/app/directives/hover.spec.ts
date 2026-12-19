import { ElementRef } from '@angular/core';
import { Hover } from './hover';

describe('Hover', () => {
  it('should create an instance', () => {
    const directive = new Hover(new ElementRef(document.createElement('div')));
    expect(directive).toBeTruthy();
  });
});
