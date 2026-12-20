import { Component, inject } from '@angular/core';

import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  RouterLink
} from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);

  perfil: 'ALUNO' | 'MONITOR' =
    this.route.snapshot.data['perfil'] === 'MONITOR'
      ? 'MONITOR'
      : 'ALUNO';

  mensagem = '';

  formulario = this.fb.nonNullable.group({
    email: ['', [
      Validators.required,
      Validators.email
    ]],
    senha: ['', Validators.required]
  });

  entrar(): void {

    if (this.formulario.invalid) {
      this.mensagem = 'Informe um e-mail válido e sua senha.';
      return;
    }

    this.mensagem = 'Formulário validado com sucesso!';

  }
}