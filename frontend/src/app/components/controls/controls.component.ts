import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-controls',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './controls.component.html',
  styleUrls: ['./controls.component.css']
})
export class ControlsComponent {
  fan=false; pump=false; light=false;
  msg='';
  constructor(private api: ApiService) {}
  send(){
    this.api.command({ fan:this.fan, pump:this.pump, light:this.light }).subscribe({
      next: ()=> this.msg = 'Command sent!',
      error: ()=> this.msg = 'Failed to send'
    });
  }
}
