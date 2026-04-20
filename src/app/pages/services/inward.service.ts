import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { InwardEntryModel } from '../models/inward-entry.model';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillModel } from '../models/bill.model';

@Injectable({
  providedIn: 'root',
})
export class InwardService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createInwardEntry(data: InwardEntryModel): Observable<InwardEntryModel> {
    return this.http.post<any>(`${this.apiUrl}/InwardEntry`, data);
  }

  uploadFile(formData: FormData) {
    return this.http.post<any>(`${this.apiUrl}/File/upload`, formData); // adjust URL
  }

  getFileById(fileId: number): Observable<HttpResponse<Blob>> {
    return this.http.get(`${this.apiUrl}/File/get/${fileId}`, {
      observe: 'response',
      responseType: 'blob',
    });
  }

  getAllBill(search: string = ''): Observable<BillModel[]> {
    return this.http.get<BillModel[]>(`${this.apiUrl}/InwardEntry/GetAllBill`, {
      params: {
        search,
      },
    });
  }

  getFilteredBills(
    search: string = '',
    fromDate: Date | string | null,
    toDate: Date | string | null
  ): Observable<any> {
    const formatDate = (date: Date | string | null): string | null => {
      if (!date) return null;

      const d = date instanceof Date ? date : new Date(date);
      if (isNaN(d.getTime())) return null;

      return d.toISOString().split('T')[0];
    };

    const params: any = {
      search,
      // pageNumber: pageNumber.toString(),
      // pageSize: pageSize.toString(),
    };

    if (fromDate) params.fromDate = formatDate(fromDate);
    if (toDate) params.toDate = formatDate(toDate);

    return this.http.get<BillModel[]>(`${this.apiUrl}/InwardEntry/GetAllBill`, { params });
  }

  getPendingBill(search: string = ''): Observable<BillModel[]> {
    return this.http.get<BillModel[]>(`${this.apiUrl}/InwardEntry/GetPendingBill`, {
      params: {
        search,
      },
    });
  }

  getBillById(id: number): Observable<BillModel> {
    return this.http.get<BillModel>(`${this.apiUrl}/InwardEntry/GetBillById/${id}`);
  }

  accountBillEntry(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/InwardEntry/AccountBillEntry/${id}`, {}); // empty body
  }
}
