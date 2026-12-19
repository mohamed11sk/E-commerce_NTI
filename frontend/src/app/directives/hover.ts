import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHover]',
})
export class Hover {
  constructor(private element: ElementRef) {}

  @HostListener('mouseenter')
  mouseenter() {
  this.element.nativeElement.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.3)';
  }

  @HostListener('mouseleave')
  mouseleave() {
  this.element.nativeElement.style.boxShadow = ""
  }
}
