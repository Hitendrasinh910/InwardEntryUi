import { Component } from '@angular/core';
import { BillModel } from '../models/bill.model';
import { Subscription } from 'rxjs';
import { InwardService } from '../services/inward.service';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BillDetail } from '../bill-detail/bill-detail';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  billData: BillModel[] = [];
  search!: string;
  private subscription!: Subscription;
  fromDate!: Date;
  toDate!: Date;

  // Pagination
  currentPage: number = 1;
  pageSize: number = 10;
  totalItems: number = 0;
  totalPages: number = 0;

  constructor(
    private inwardService: InwardService,
    private toastr: ToastrService,
    private modalService: NgbModal
  ) {
    // this.subscription = this.userService.listChanged$.subscribe(() => {
    //   this.getAllBill();
    // });
  }

  ngOnInit(): void {
    this.getAllBill();
  }

  billDetail(id = 0) {
    const modelRef = this.modalService.open(BillDetail);
    modelRef.componentInstance.id = id;
  }

  searchData() {
    this.currentPage = 1;
    this.getAllBill();
  }

  getAllBill() {
    console.log(this.fromDate);
    this.inwardService.getFilteredBills(this.search, this.fromDate, this.toDate).subscribe({
      next: (res) => {
        this.billData = res;
        this.totalItems = res.length;
        this.totalPages = Math.ceil(this.totalItems / this.pageSize);
      },
      error: (err) => console.error('Error loading item', err),
    });
  }

  previewFile(fileId: number) {
    this.inwardService.getFileById(fileId).subscribe((response) => {
      const blob = response.body!;
      const url = window.URL.createObjectURL(blob);
      window.open(url); // 👈 opens in new tab for preview
    });
  }

  accountBillEntry(id: number) {
    this.inwardService.accountBillEntry(id).subscribe({
      next: (data) => {
        this.toastr.success('Bill Entry Successfuly');
        this.getAllBill();
        // this.inwardService.notifyListChanged();
        console.log(data);
        // this.close();
      },
      error: (err) => {
        this.toastr.error(err.error.error);
        console.log('Error Updating User', err);
      },
    });
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.getAllBill();
    }
  }

  changePageSize(size: number) {
    this.pageSize = size;
    this.currentPage = 1;
    this.getAllBill();
  }
}
