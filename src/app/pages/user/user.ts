import { Component, OnInit } from '@angular/core';
import { UserModel } from './models/user-model.model';
import { UserService } from './services/user.service';
import { DatePipe, NgClass } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AddUser } from './add-user/add-user';
import { Pagination } from '../../shared/pagination/pagination';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-user',
  imports: [DatePipe, FormsModule, Pagination],
  templateUrl: './user.html',
  styleUrl: './user.scss'
})
export class User implements OnInit{
  userData: UserModel[] = []
  search!: string;
  private subscription!: Subscription;
  // Pagination
  currentPage: number = 1;
  pageSize: number = 5;
  totalItems: number = 0;
  totalPages: number = 0;

  constructor(
    private userService: UserService,
    private modalService: NgbModal
  ){
    this.subscription = this.userService.listChanged$.subscribe(() => {
      this.getAllUser();
    });
  }

  ngOnInit(): void {
    this.getAllUser()
  }

  addUser(id = 0){
    const modelRef = this.modalService.open(AddUser);
    modelRef.componentInstance.id = id;
  }

  searchData(){
    this.currentPage = 1;
    this.getAllUser()
  }

  getAllUser(){
    this.userService.getAllUser(this.search, this.currentPage, this.pageSize).subscribe({
      next: (res) => {
        this.userData = res;
        this.totalItems = res.length > 0 ? res[0].totalCount : 0;
        this.totalPages = Math.ceil(this.totalItems / this.pageSize);
      },
      error: (err) => console.error('Error loading item', err),
    });
  }

  changePage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.getAllUser();
    }
  }

  changePageSize(size: number) {
    this.pageSize = size;
    this.currentPage = 1;
    this.getAllUser();
  }
}
