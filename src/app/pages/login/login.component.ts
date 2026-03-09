import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
 styleUrls: ['./login.component.css'],
 standalone:true
})
export class LoginComponent {

  loginObj : any = {
    email:'',
    contactNo:''
  }

  http=inject(HttpClient);
  router=inject(Router);

  onLogin(){
    debugger;
    this.http.post('https://localhost:7001/api/EmployeeMaster/Login',this.loginObj).subscribe({
      next:(result:any)=>{
     this.router.navigateByUrl("dashboard");
     localStorage.setItem('empLoginUser',result.data);
      },
      
        error:(error:any) => {
        alert(error.error.message);
        }
    })       
      
  }
}
