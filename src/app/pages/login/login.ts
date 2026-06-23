import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginobj: any = {
    email: '',
    contactNo: ''
  }

  http = inject(HttpClient);

  onLogin() {

    debugger;
    this.http.post("https://localhost:7062/api/EmployeeMaster/Login", this.loginobj).subscribe({
      next: (result: any) => {
        console.log(result);
      },
      error: (error: any) => {
        console.log(error);
      }
    })
  }
}
