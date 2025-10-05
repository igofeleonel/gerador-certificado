import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ItemCertificadoComponent } from '../../_components/item-certificado/item-certificado';
import { SecondaryButton } from '../../_components/secondary-button/secondary-button';
import { Certificado } from '../../Interfaces/certificado';
import { CertificadoService } from '../../_services/certificado';

@Component({
  selector: 'app-certificados',
  standalone: true,
  imports: [ItemCertificadoComponent, SecondaryButton, RouterLink],
  templateUrl: './certificados.html',
  styleUrls: ['./certificados.css'],
})
export class Certificados implements OnInit {
  certificados: Certificado[] = [];

  constructor(private certificadoService: CertificadoService) {}

  ngOnInit(): void {
    this.certificados = this.certificadoService.certificados;
  }
}
