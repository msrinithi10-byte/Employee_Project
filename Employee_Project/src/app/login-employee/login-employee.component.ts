import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { EmployeeService } from '../employee.service';


@Component({
  selector: 'app-login-employee',
  templateUrl: './login-employee.component.html',
  styleUrls: ['./login-employee.component.css']
})
export class LoginEmployeeComponent implements OnInit {

   Employee: any[] = [];

  constructor(private service: EmployeeService) {}


  ngOnInit(): void {
    this.getEmployee();
  }

   getEmployee() {
    this.service.getEmployee().subscribe((data: any) => {
      this.Employee = data;
    });
  }

  submitForm(from:NgForm){
    console.log("loginEmployee:");
    console.log(from.value);
  }
  

  //  Loginbutton() {
  //   alert("login successfully");
  // }


  login = {
  username: '',
  password: ''
};

loginEmployee() {
  const employee = this.Employee.find(emp =>
    emp.username === this.login.username &&
    emp.password === this.login.password
  );

  if (employee) {
    alert("Login Successfully");
  } else {
    alert("Invalid Username or Password");
  }
}



}


 