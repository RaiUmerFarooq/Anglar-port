import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { About } from '../about/about';
gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'hero',
  imports: [About],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero implements AfterViewInit {
  @ViewChild('heroImage') heroImage!: ElementRef;
  @ViewChild('heroSection') heroSection!: ElementRef;
  ngAfterViewInit() {
    const timeLine = gsap.timeline({
      scrollTrigger: {
        trigger: this.heroSection.nativeElement,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        pin: true,
      }
    });
    timeLine.fromTo(this.heroImage.nativeElement, {
      scale: 150,
    },
      {
        scale: 1.1,
        ease: 'power1.inOut',

      }
    )
    
  }
}
