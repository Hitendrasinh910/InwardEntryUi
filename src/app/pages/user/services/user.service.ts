import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserModel, UserType } from '../models/user-model.model';
import { Observable, Subject } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private baseUrl = environment.apiUrl;
  private apiUrl = `${this.baseUrl}/User`;

  private listChanged = new Subject<void>();
    listChanged$ = this.listChanged.asObservable();
  constructor(private http: HttpClient) {}

  createUser(data: UserModel): Observable<UserModel> {
    return this.http.post<UserModel>(this.apiUrl, data);
  }

  getAllUser(search: string = '', pageNumber: number = 1, pageSize: number = 10): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(
      this.apiUrl,
      {
        params: {
          search,
          pageNumber: pageNumber.toString(),
          pageSize: pageSize.toString()
        }
      }
    );
  }

  getUserById(id: number): Observable<UserModel> {
    return this.http.get<UserModel>(`${this.apiUrl}/${id}`);
  }

  updateUser(id: number, data: UserModel): Observable<UserModel> {
    return this.http.put<UserModel>(`${this.apiUrl}/${id}`, data);
  }

  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getAllUserType(): Observable<UserType[]> {
    return this.http.get<UserType[]>(`${this.apiUrl}/UserType`);
  }

  getUserDropdown(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.apiUrl}/UserDropdown`);
  }

  notifyListChanged() {
    this.listChanged.next();
  }
}
