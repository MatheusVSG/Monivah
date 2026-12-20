import {
  Component,
  OnInit,
  OnDestroy,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { Router } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-carregamento',
  standalone: true,
  imports: [],
  templateUrl: './carregamento.component.html',
  styleUrl: './carregamento.component.css'
})
export class CarregamentoComponent
  implements OnInit, OnDestroy {

  private temporizador?: ReturnType<typeof setTimeout>;

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object
  ) { }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.temporizador = setTimeout(() => {
        this.router.navigate(['/login']);
      }, 3000);
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.temporizador);
  }
}