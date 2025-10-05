import { Component, ViewChild } from '@angular/core';
import { SecondaryButton } from '../../_components/secondary-button/secondary-button';
import { PrimaryButton } from '../../_components/primary-button/primary-button';
import { FormsModule, NgForm, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Certificado } from '../../Interfaces/certificado';
import { CertificadoService } from '../../_services/certificado';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';

@Component({
  selector: 'app-certificado-form',
  imports: [SecondaryButton, PrimaryButton, FormsModule, CommonModule],
  templateUrl: './certificado-form.html',
  styleUrls: ['./certificado-form.css'],
})
export class CertificadoForm {
  constructor(private certificadoService: CertificadoService, private route: Router) {}

  @ViewChild('form') form!: NgForm;

  certificado: Certificado = {
    id: '',
    atividades: [],
    nome: '',
    dataEmissao: '',
  };

  atividade: string = '';

  campoInvalido(control?: NgModel) {
    return !!control && control.invalid && control.touched;
  }

  formValido() {
    return this.certificado.atividades.length > 0 && this.certificado.nome.trim().length > 0;
  }

  onNomeInput(nomeRef?: NgModel) {
    if (!nomeRef) return;
    if (this.certificado.nome && this.certificado.nome.trim().length > 0) {
      nomeRef.control.markAsUntouched();
    }
  }

  adicionarAtividade() {
    const atividadeLimpa = this.atividade.trim();
    if (!atividadeLimpa) {
      return;
    }

    this.certificado.atividades.push(atividadeLimpa);
    this.atividade = '';

    const nomeControl = this.form?.controls['nome'];
    if (nomeControl && this.certificado.nome.trim().length > 0) {
      nomeControl.markAsUntouched();
    }
  }

  excluirAtividade(index: number) {
    this.certificado.atividades.splice(index, 1);
  }

  submit() {
    if (!this.formValido()) {
      Object.keys(this.form.controls).forEach((key) => {
        const control = this.form.controls[key];
        control.markAsTouched();
      });
      return;
    }

    this.certificado.dataEmissao = this.dataAtual();
    this.certificado.id = uuidv4();
    this.certificadoService.adicionarCertificado(this.certificado);

    this.route.navigate(['certificados', this.certificado.id]);

    // (Opcional) Resetar o formulário depois
    // this.certificado = this.estadoInicialCertificado();
    // this.atividade = '';
  }

  dataAtual() {
    const dataAtual = new Date();
    const dia = String(dataAtual.getDate()).padStart(2, '0');
    const mes = String(dataAtual.getMonth() + 1).padStart(2, '0');
    const ano = dataAtual.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }

  estadoInicialCertificado(): Certificado {
    return {
      id: '',
      atividades: [],
      nome: '',
      dataEmissao: '',
    };
  }
}
