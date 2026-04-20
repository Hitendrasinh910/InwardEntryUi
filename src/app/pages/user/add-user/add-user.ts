import { Component, OnInit } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { UserService } from '../services/user.service';
import { ToastrService } from 'ngx-toastr';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputField } from '../../../shared/input-field/input-field';
import { DropdownField } from '../../../shared/dropdown-field/dropdown-field';

@Component({
  selector: 'app-add-user',
  imports: [ReactiveFormsModule, InputField, DropdownField],
  templateUrl: './add-user.html',
})
export class AddUser implements OnInit{
  userForm!: FormGroup;
  id = 0;
  title = 'Add User';
  button = 'Save';

  userTypeList = [{ value: 0, label: 'Select' }]; 
  companyList = [{ value: 0, label: 'Select' }];

  constructor(
    private modalService: NgbActiveModal,
    private userService: UserService,
    private toastr: ToastrService,
  ) {
    this.userForm = new FormGroup({
      userTypeId: new FormControl('', [Validators.required, Validators.minLength(1)]),
      personName: new FormControl('', [Validators.required]),
      contactNo: new FormControl('', [Validators.required,Validators.pattern(/^[6-9]\d{9}$/), Validators.minLength(10), Validators.maxLength(10)]),
      username: new FormControl('', [Validators.required]),
      password: new FormControl('', [Validators.required]),
      allowLogin: new FormControl(true)
    });
  }

  ngOnInit() {
    this.patchData();
    // this.getAllCompany();
    this.getAllUserType();
    this.id > 0 ? (this.title = 'Update User') : (this.title = 'Add User');
    this.id > 0 ? (this.button = 'Update') : (this.button = 'Save');
  }

  close() {
    this.modalService.close();
  }

  saveData() {
    if (!this.userForm.valid) {
      this.toastr.error('Please fill all required fields.');
      return;
    };

    this.id > 0 ? this.updateUser() : this.addUser();
  }

  // getAllCompany() {
  //   this.companyService.getAllCompany().subscribe({
  //     next: (res) => {
  //       this.companyList = [
  //         ...res.map((loc) => ({
  //           value: loc.companyId,
  //           label: loc.companyName,
  //         })),
  //       ];
  //     },
  //     error: (err) => {
  //       console.error('Error Loading Location', err);
  //     },
  //   });
  // }

  getAllUserType() {
    this.userService.getAllUserType().subscribe({
      next: (data) => {
        this.userTypeList = [
          ...data.map((type) => ({
            value: type.userTypeId,
            label: type.userTypeName,
          })),
        ];
      },
      error: (err) => {
        console.error('Error Loading Location', err);
      },
    });
    console.log(this.userTypeList)
  }

  addUser() {
    console.log(this.userForm.value);
    this.userService.createUser(this.userForm.value).subscribe({
      next: (data) => {
        this.toastr.success('User Added Successfuly');
        this.userService.notifyListChanged();
        console.log(data);
        this.close();

      },
      error: (err) => {
        this.toastr.error(err.error.error)
        console.error('Error Adding User', err);
      }
    });
  }

  updateUser() {
    this.userService.updateUser(this.id, this.userForm.value).subscribe({
      next: (data) => {
        this.toastr.success('User Updated Successfuly');
        this.userService.notifyListChanged();
        console.log(data);
        this.close();
      },
      error: (err) => {
        this.toastr.error(err.error.error);
        console.log('Error Updating User', err);
      }
    });
  }

  patchData() {
    if (this.id > 0) {
      this.userService.getUserById(this.id).subscribe({
        next: (data) => {
          this.userForm.patchValue(data);
        },
        error: (err) => {
          console.error('Error loading Location', err);
        },
      });
    }
  }
}
