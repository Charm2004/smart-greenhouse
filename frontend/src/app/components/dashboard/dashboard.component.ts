import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { NgxChartsModule } from '@swimlane/ngx-charts';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  latest:any=null;
  chartData:any[] = [];
  view: any = [700, 300];
  loading=false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.refresh();
    setInterval(()=>this.refresh(), 5000);
    const to = Math.floor(Date.now()/1000);
    const from = to - 3600;
    this.api.range(from, to).subscribe(rows => {
      this.chartData = [
        { name: 'Temperature', series: rows.map(r => ({ name: new Date(r.timestamp*1000), value: r.temperature })) },
        { name: 'Humidity',    series: rows.map(r => ({ name: new Date(r.timestamp*1000), value: r.humidity })) }
      ];
    });
  }

  refresh(){
    this.loading=true;
    this.api.latest().subscribe({
      next: d => this.latest = d,
      complete: ()=> this.loading=false
    });
  }
}
