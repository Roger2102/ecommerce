import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ViewChild,
  ElementRef,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { RelatorioService } from '../../services/relatorio';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('lineCanvas') lineCanvas!: ElementRef<HTMLCanvasElement>;

  private relatorioService = inject(RelatorioService);

  loading = true;
  error = '';
  private barChart: Chart | null = null;
  private lineChart: Chart | null = null;
  private pendingData: any = null;

  ngOnInit(): void {
    this.relatorioService.getVendas().subscribe({
      next: (data) => {
        this.loading = false;
        this.pendingData = data;
        this.tryRenderCharts();
      },
      error: (err: Error) => {
        this.loading = false;
        this.error = err.message;
      },
    });
  }

  ngAfterViewInit(): void {
    this.tryRenderCharts();
  }

  private tryRenderCharts(): void {
    if (!this.pendingData || !this.barCanvas || !this.lineCanvas) return;
    const data = this.pendingData;
    this.pendingData = null;
    this.renderBarChart(data);
    this.renderLineChart(data);
  }

  private renderBarChart(data: any): void {
    this.barChart = new Chart(this.barCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Vendas Realizadas (R$)',
            data: data.valores,
            backgroundColor: 'rgba(37, 99, 235, 0.7)',
            borderColor: 'rgba(37, 99, 235, 1)',
            borderWidth: 2,
            borderRadius: 6,
          },
          {
            label: 'Meta (R$)',
            data: data.meta,
            backgroundColor: 'rgba(16, 185, 129, 0.4)',
            borderColor: 'rgba(16, 185, 129, 1)',
            borderWidth: 2,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: {
            display: true,
            text: 'Vendas por Mês vs Meta',
            font: { size: 16 },
          },
        },
        scales: {
          y: {
            beginAtZero: true,
            ticks: {
              callback: (v) => `R$ ${Number(v).toLocaleString('pt-BR')}`,
            },
          },
        },
      },
    });
  }

  private renderLineChart(data: any): void {
    const acumulado = data.valores.map((_: number, i: number) =>
      data.valores.slice(0, i + 1).reduce((a: number, b: number) => a + b, 0)
    );
    this.lineChart = new Chart(this.lineCanvas.nativeElement, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [
          {
            label: 'Receita Acumulada (R$)',
            data: acumulado,
            fill: true,
            borderColor: 'rgba(124, 58, 237, 1)',
            backgroundColor: 'rgba(124, 58, 237, 0.1)',
            tension: 0.4,
            pointRadius: 5,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: {
            display: true,
            text: 'Receita Acumulada no Ano',
            font: { size: 16 },
          },
        },
        scales: {
          y: {
            ticks: {
              callback: (v) => `R$ ${Number(v).toLocaleString('pt-BR')}`,
            },
          },
        },
      },
    });
  }

  ngOnDestroy(): void {
    this.barChart?.destroy();
    this.lineChart?.destroy();
  }
}
