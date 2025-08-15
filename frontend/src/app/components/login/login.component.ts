import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email='admin@example.com';
  password='password';
  loading=false;
  error='';
  constructor(private api: ApiService, private auth: AuthService, private router: Router) {}
  submit(){
    this.loading=true; this.error='';
    this.api.login(this.email, this.password).subscribe({
      next: (res)=>{ this.auth.token = res.token; this.router.navigateByUrl('/'); },
      error: (e)=>{ this.error = e?.error?.error || 'Login failed'; this.loading=false; },
      complete: ()=> this.loading=false
    });
  }
}
