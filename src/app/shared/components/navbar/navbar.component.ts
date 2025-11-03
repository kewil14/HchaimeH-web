import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar" [class.scrolled]="isScrolled">
      <div class="nav-container">
        <a routerLink="/" class="logo">🏥 HCHAIME</a>
        
        <ul class="nav-menu" [class.active]="menuOpen">
          <li><a routerLink="/" (click)="closeMenu()">Accueil</a></li>
          <li><a routerLink="/services" (click)="closeMenu()">Services</a></li>
          <li><a routerLink="/specialites" (click)="closeMenu()">Spécialités</a></li>
          <li><a routerLink="/equipe" (click)="closeMenu()">Équipe</a></li>
          <li><a routerLink="/contact" (click)="closeMenu()">Contact</a></li>
          <li>
            <a routerLink="/payment" class="btn-primary" (click)="closeMenu()">
              Paiement en ligne
            </a>
          </li>
        </ul>
        
        <div class="hamburger" (click)="toggleMenu()" [class.active]="menuOpen">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: fixed;
      top: 0;
      width: 100%;
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(10px);
      box-shadow: 0 2px 20px rgba(0,0,0,0.1);
      z-index: 1000;
      transition: all 0.3s ease;
    }

    .navbar.scrolled {
      box-shadow: 0 4px 30px rgba(0,0,0,0.15);
    }

    .nav-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 1rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      font-size: 1.8rem;
      font-weight: bold;
      background: linear-gradient(135deg, #0066cc, #00cc99);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      text-decoration: none;
    }

    .nav-menu {
      display: flex;
      gap: 2rem;
      list-style: none;
      align-items: center;
      margin: 0;
    }

    .nav-menu a {
      text-decoration: none;
      color: #333;
      font-weight: 500;
      transition: color 0.3s;
      position: relative;
    }

    .nav-menu a:hover {
      color: #0066cc;
    }

    .btn-primary {
      background: linear-gradient(135deg, #0066cc, #00cc99);
      color: white !important;
      padding: 0.8rem 2rem;
      border-radius: 50px;
      transition: transform 0.3s;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
    }

    .hamburger {
      display: none;
      flex-direction: column;
      gap: 5px;
      cursor: pointer;
    }

    .hamburger span {
      width: 25px;
      height: 3px;
      background: #0066cc;
      border-radius: 3px;
      transition: all 0.3s;
    }

    @media (max-width: 768px) {
      .hamburger {
        display: flex;
      }

      .nav-menu {
        position: fixed;
        left: -100%;
        top: 80px;
        flex-direction: column;
        background: white;
        width: 100%;
        text-align: center;
        transition: 0.3s;
        box-shadow: 0 10px 27px rgba(0,0,0,0.1);
        padding: 2rem 0;
      }

      .nav-menu.active {
        left: 0;
      }
    }
  `]
})
export class NavbarComponent  {
  menuOpen = false;
    isScrolled = false;

    constructor() {
      if (typeof window !== 'undefined') {
        window.addEventListener('scroll', () => {
          this.isScrolled = window.scrollY > 50;
        });
      }
    }

    toggleMenu() {
      this.menuOpen = !this.menuOpen;
    }

    closeMenu() {
      this.menuOpen = false;
    }
}
