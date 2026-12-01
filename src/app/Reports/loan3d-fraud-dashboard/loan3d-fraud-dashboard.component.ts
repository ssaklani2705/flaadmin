import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { DataProviderService } from '../../service/data-provider.service';
import * as Highcharts from 'highcharts/esm/highcharts';
import type { Options } from 'highcharts';
import { HighchartsChartComponent } from 'highcharts-angular';

export interface BranchCategoryAmount {
  catOfBranch: string;
  totalAmount: number;
}

export interface StateWiseAmount {
  state: string;
  totalAmount: number;
}

@Component({
  selector: 'app-loan3d-fraud-dashboard',
  imports: [CommonModule, MatIconModule, HighchartsChartComponent],
  templateUrl: './loan3d-fraud-dashboard.component.html',
  styleUrl: './loan3d-fraud-dashboard.component.scss',
})
export class Loan3dFraudDashboardComponent {
  overallData: BranchCategoryAmount[] = [];
  stateWiseData: StateWiseAmount[] = [];

  isLoadingOverall = true;
  isLoadingStates = true;

  overallError = '';
  stateWiseError = '';

  showStateTable = false;

  stateWiseTableData: {
    state: string;
    percentage: number;
  }[] = [];

  showOverallTable = false;

  overallTableData: {
    category: string;
    percentage: number;
  }[] = [];

  Highcharts: typeof Highcharts = Highcharts;

  overallCopied = false;
  stateCopied = false;

  // OVERALL CATEGORY CHARTS
  overallBarChartOptions: Options = {};
  overallPieChartOptions: Options = {};

  // STATE-WISE CHARTS
  stateWiseBarChartOptions: Options = {};
  stateWisePieChartOptions: Options = {};

  labels: string[] = ['Metro', 'Urban', 'Rural', 'Semi Urban'];
  colors = ['#4285F4', '#34A853', '#EA4335', '#FB8C00'];

  stateChartColors: string[] = [
    '#19345a',
    '#2f6fa3',
    '#c0392b',
    '#e6a23c',
    '#269b80',
    '#8064a2',
    '#d66b91',
    '#6c8799',
    '#8c9b45',
    '#e07845',
  ];

  private create3DBarChart(
    categories: string[],
    values: number[],
    colors: string[],
    xAxisTitle: string,
  ): Options {
    return {
      chart: {
        type: 'column',
        backgroundColor: 'transparent',
        height: 350,
        options3d: {
          enabled: true,
          alpha: 12,
          beta: 15,
          depth: 100,
          viewDistance: 25,
        },
        events: {
          load: function () {
            this.reflow();
          },
        },
      },

      title: {
        text: '',
      },

      credits: {
        enabled: false,
      },

      legend: {
        enabled: false,
      },

      xAxis: {
        categories,
        title: {
          text: xAxisTitle,
        },
        labels: {
          style: {
            fontSize: '11px',
          },
        },
      },

      yAxis: {
        min: 0,
        max: 100,
        title: {
          text: 'Percentage (%)',
        },
        labels: {
          format: '{value}%',
        },
      },

      tooltip: {
        pointFormat: '<b>{point.y:.2f}%</b>',
      },

      plotOptions: {
        column: {
          depth: 35,
          borderRadius: 5,
          colorByPoint: true,
          groupZPadding: 10,
        },
      },

      series: [
        {
          type: 'column',
          name: 'Percentage',
          data: values.map((value, index) => ({
            y: value,
            color: colors[index % colors.length],
          })),
        },
      ],
    };
  }

  private create3DPieChart(
    categories: string[],
    values: number[],
    colors: string[],
  ): Options {
    return {
      chart: {
        type: 'pie',
        backgroundColor: 'transparent',
        height: 350,
        options3d: {
          enabled: true,
          alpha: 45,
          beta: 0,
        },
        events: {
          load: function () {
            this.reflow();
          },
        },
      },

      title: {
        text: '',
      },

      credits: {
        enabled: false,
      },

      tooltip: {
        pointFormat: '<b>{point.percentage:.2f}%</b>',
      },

      legend: {
        enabled: true,
        align: 'center',
        verticalAlign: 'bottom',
      },

      plotOptions: {
        pie: {
          depth: 45,
          allowPointSelect: true,
          cursor: 'pointer',
          showInLegend: true,
          dataLabels: {
            enabled: true,
            format: '{point.name}: {point.percentage:.2f}%',
          },
        },
      },

      series: [
        {
          type: 'pie',
          name: 'Percentage',
          data: categories.map((category, index) => ({
            name: category,
            y: values[index],
            color: colors[index % colors.length],
          })),
        },
      ],
    };
  }

  constructor(private dataProvider: DataProviderService) {}

  ngOnInit(): void {
    this.getOverallLoanFraud();
    this.getStateWiseLoanFraud();
  }

  getOverallLoanFraud(): void {
    this.isLoadingOverall = true;
    this.overallError = '';

    this.dataProvider.getApprovedAmountByBranchCategory().subscribe({
      next: (response: BranchCategoryAmount[]) => {
        this.overallData = response || [];
        this.updateOverallCharts(this.overallData);
        this.isLoadingOverall = false;
      },
      error: (error) => {
        console.error('Overall loan fraud API error:', error);
        this.overallError = 'Unable to load overall loan fraud data.';
        this.isLoadingOverall = false;
      },
    });
  }

  getStateWiseLoanFraud(): void {
    this.isLoadingStates = true;
    this.stateWiseError = '';

    this.dataProvider.getApprovedAmountStatewise().subscribe({
      next: (response: StateWiseAmount[]) => {
        this.stateWiseData = response || [];

        this.updateStateWiseChart();

        this.isLoadingStates = false;
      },

      error: (error) => {
        console.error('State-wise loan fraud API error:', error);

        this.stateWiseError = 'Unable to load state-wise loan fraud data.';

        this.isLoadingStates = false;
      },
    });
  }

  updateOverallCharts(data: BranchCategoryAmount[]): void {
    const amountMap = new Map<string, number>();

    (data || []).forEach((record) => {
      const category = record.catOfBranch
        ?.trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');

      if (category) {
        amountMap.set(category, Number(record.totalAmount ?? 0));
      }
    });

    const amountValues = this.labels.map((category) => {
      const normalizedCategory = category
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');

      return amountMap.get(normalizedCategory) ?? 0;
    });

    const percentageValues = this.calculatePercentages(amountValues);

    this.overallTableData = this.labels.map((category, index) => ({
      category,
      percentage: percentageValues[index],
    }));

    this.overallBarChartOptions = this.create3DBarChart(
      this.labels,
      percentageValues,
      this.colors,
      'Category of Branch',
    );

    this.overallPieChartOptions = this.create3DPieChart(
      this.labels,
      percentageValues,
      this.colors,
    );
  }

  updateStateWiseChart(): void {
    const sortedData = [...this.stateWiseData]
      .filter((item) => item.state && Number(item.totalAmount) > 0)
      .sort((a, b) => Number(b.totalAmount) - Number(a.totalAmount));

    const stateLabels = sortedData.map((item) => item.state);

    const amountValues = sortedData.map((item) =>
      Number(item.totalAmount ?? 0),
    );

    const percentageValues = this.calculatePercentages(amountValues);

    const chartColors = sortedData.map(
      (_, index) => this.stateChartColors[index % this.stateChartColors.length],
    );

    this.stateWiseTableData = sortedData.map((item, index) => ({
      state: item.state,
      percentage: percentageValues[index],
    }));

    this.stateWiseBarChartOptions = this.create3DBarChart(
      stateLabels,
      percentageValues,
      chartColors,
      'States',
    );

    this.stateWisePieChartOptions = this.create3DPieChart(
      stateLabels,
      percentageValues,
      chartColors,
    );
  }

  get stateChartHeight(): number {
    return Math.max(350, this.stateWiseData.length * 40);
  }

  private calculatePercentages(values: number[]): number[] {
    const total = values.reduce((sum, value) => sum + value, 0);

    if (total <= 0) {
      return values.map(() => 0);
    }

    return values.map((value) => Number(((value / total) * 100).toFixed(2)));
  }

  copyOverallTable(): void {
    const headers = ['Category', 'Percentage'];

    const rows = this.overallTableData.map((item) => [
      item.category,
      `${item.percentage.toFixed(2)}%`,
    ]);

    this.copyTableToClipboard(headers, rows, 'overall');
  }

  copyStateTable(): void {
    const headers = ['State', 'Percentage'];

    const rows = this.stateWiseTableData.map((item) => [
      item.state,
      `${item.percentage.toFixed(2)}%`,
    ]);

    this.copyTableToClipboard(headers, rows, 'state');
  }

  private async copyTableToClipboard(
    headers: string[],
    rows: string[][],
    tableType: 'overall' | 'state',
  ): Promise<void> {
    const tableContent = [
      headers.join('\t'),
      ...rows.map((row) => row.join('\t')),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(tableContent);

      if (tableType === 'overall') {
        this.overallCopied = true;

        setTimeout(() => {
          this.overallCopied = false;
        }, 2000);
      } else {
        this.stateCopied = true;

        setTimeout(() => {
          this.stateCopied = false;
        }, 2000);
      }
    } catch (error) {
      console.error('Unable to copy table:', error);
    }
  }
}
