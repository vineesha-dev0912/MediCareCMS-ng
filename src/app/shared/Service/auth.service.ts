import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { users } from '../model/users';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  getDoctorId(): number {
    const user = JSON.parse(localStorage.getItem('currentUser') || '{}');
  return user?.doctorId;
  }

  constructor(private httpClient: HttpClient, 
    private router: Router) { }
    //login 
    public loginVerify(user: users): Observable<any>{
      // POST with a body: the password must not travel in the URL
      return this.httpClient.post<users>(environment.apiUrl + '/Logins', {
        username: user.userName,
        password: user.password
      });
    }

    //logout
    public logoutWithClearKeyValues(){
      // clear all session and local storage
      localStorage.removeItem("USER_NAME");
      localStorage.removeItem("ACCESS_ROLE");
      localStorage.removeItem("JWT_TOKEN");
      
      //redirect to login
      this.router.navigate(['auth/login']);
    }
}
