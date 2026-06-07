import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface VendasData {
  labels: string[];
  valores: number[];
  meta: number[];
}

@Injectable({
  providedIn: 'root',
})
export class RelatorioService {
  private http = inject(HttpClient);
  private readonly API_URL = '/api/relatorios/vendas';

  getVendas(): Observable<VendasData> {
    return this.http.get<VendasData>(this.API_URL).pipe(
      catchError((error: HttpErrorResponse) => {
        const msg =
          error.status === 0
            ? 'Sem conexão com o servidor. Verifique se o backend está rodando.'
            : `Erro ${error.status}: ${error.message}`;
        return throwError(() => new Error(msg));
      })
    );
  }
}
