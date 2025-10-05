import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { SecondaryButton } from '../secondary-button/secondary-button';

@Component({
  selector: 'app-item-certificado',
  standalone: true,
  imports: [SecondaryButton],
  templateUrl: './item-certificado.html',
  styleUrls: ['./item-certificado.css'],
})
export class ItemCertificadoComponent {
  @Input() nomeAluno: string = '';
  @Input() dataEmissao: string = '';
  @Input() id: string = '';

  constructor(private router: Router) {}

  redirecionaCertificado() {
    this.router.navigate(['/certificados', this.id]);
  }
}
