import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Menubar } from 'primeng/menubar';
import { MenuItem, PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Menubar, ButtonModule, PrimeTemplate],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  isDarkMode = signal(false);

  items: MenuItem[] = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      routerLink: '/'
    },
    {
      label: 'Dialogs',
      icon: 'pi pi-box',
      items: [
        {
          label: 'Dinamic',
          icon: 'pi pi-window',
          routerLink: '/dialogs/dinamic'
        }
      ]
    },
    {
      label: 'Tables',
      icon: 'pi pi-box',
      items: [
        {
          label: 'selection checkbox',
          icon: 'pi pi-window',
          routerLink: '/tables/selection-checkbox'
        }
      ]
    }
  ];

  constructor() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'true') {
      this.isDarkMode.set(true);
      document.documentElement.classList.add('app-dark');
    }
  }

  toggleDarkMode() {
    this.isDarkMode.update(v => !v);
    document.documentElement.classList.toggle('app-dark');
    localStorage.setItem('darkMode', String(this.isDarkMode()));
  }
}
