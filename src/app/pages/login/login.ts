import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginService } from './services/login.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginForm!: FormGroup;
  userId!: number;

  constructor(
    private router: Router, 
    private loginService: LoginService, 
    private toastr: ToastrService,
  ) {
    this.loginForm = new FormGroup({
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
    });

    
  }

  ngOnInit(): void {
    // localStorage.clear();
    this.router.events.subscribe(event => {
      if (event) {
        console.log(event)
      }
    })
  }

  onSubmit() {
    if (!this.loginForm || !this.loginForm.valid){
      this.toastr.error('Please fill all required fields.');
      return;
    }

    this.loginService.loginUser(this.loginForm.value).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.toastr.success(response.message);
        this.userId = response.userId;
        if(response.userRole == 'Admin'){
          this.router.navigate(['/user']);
        }else if(response.userRole == 'Inward'){
          this.router.navigate(['/inward-entry']);
        }else if(response.userRole == 'Account'){
          this.router.navigate(['/account-entry']);
        }else{
          this.router.navigate(['/dashboard']);
        }
        // this.getUserRight();
        // this.loginService.login(response.userId);
        localStorage.setItem('userId', response.userId);
        localStorage.setItem('userRole', response.userRole);
      },
      error: (err) => {
        const errorMessage = err.error?.error || 'An error occurred';
        this.toastr.error(errorMessage);
        console.error(errorMessage);
      }
    });
  }

}
