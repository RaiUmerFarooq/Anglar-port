import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';
import { Hero } from './hero/hero';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, CommonModule, Hero,],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App  {
 
  protected readonly title = signal('Umer');
  navlinks = [
    {label: 'Home', link: '/home'},
    {label: 'About', link: '/about'},
    {label: 'Contact', link: '/contact'}
  ]
}