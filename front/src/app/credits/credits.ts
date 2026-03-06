import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TCredit } from './types';

@Component({
  selector: 'app-credits',
  imports: [FormsModule],
  templateUrl: './credits.html',
  styleUrl: './credits.css',
})
export class Credits {
  credit: TCredit;
  creditList = signal<TCredit[]>([]);
  showForm = signal(false);

  constructor(private http: HttpClient) {
    this.credit = {
      cedula: '',
      nombres: '',
      apellidos: '',
      plazo: 0,
      tasaInteres: 0,
      valorCredito: 0,
    };

    this.getCredits();
  }

  getCredits() {
    this.http.get<TCredit[]>('http://localhost:3000/api/credits/getCredits').subscribe((credits) => {
      this.creditList.set(credits);
    });
  }

  createCredit() {
    this.http.post<TCredit>('http://localhost:3000/api/credits/createCredits', this.credit).subscribe(() => {
      this.getCredits();
      this.resetForm();
    });
  }

  resetForm() {
    this.credit = {
      cedula: '',
      nombres: '',
      apellidos: '',
      plazo: 0,
      tasaInteres: 0,
      valorCredito: 0,
    };
    this.showForm.set(false);
  }
}
