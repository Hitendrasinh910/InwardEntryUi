import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InwardService } from '../services/inward.service';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-inward-entry',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './inward-entry.html',
  styleUrl: './inward-entry.scss'
})
export class InwardEntry {
  inwardEntryForm!: FormGroup;
  entryDate: string = '';
  inwardTime: string = '';

  constructor(
    private inwardService: InwardService,
    private tostr: ToastrService
  ) {
    this.inwardEntryForm = new FormGroup({
      partyName: new FormControl('', Validators.required),
      billEntries: new FormArray([this.createBillEntryGroup()])
    }); 
  }
  
  createBillEntryGroup(): FormGroup {
    return new FormGroup({
      billNumber: new FormControl('', Validators.required),
      billPhotoId: new FormControl(''),
      vehicleDetailPhotoId: new FormControl(''),
      vehicleMaterialPhotoId: new FormControl(''),
      extraPhotoId: new FormControl(),
    });
  }
  
  
  ngOnInit() {
    const now = new Date();
    this.entryDate = now.toISOString().split('T')[0];
    this.inwardTime = now.toTimeString().split(' ')[0];
  }

  get billEntries() {
    return this.inwardEntryForm.get('billEntries') as FormArray;
  }

  addBillEntry() {
    this.billEntries.push(this.createBillEntryGroup());
  }

  removeBillEntry(index: number) {
    if (this.billEntries.length > 1) {
      this.billEntries.removeAt(index);
    }
  }

  selectedFiles: { [index: number]: { [key: string]: File } } = {};

  onFileSelected(event: any, index: number, controlName: string) {
  const file: File = event.target.files[0];
  if (!this.selectedFiles[index]) {
    this.selectedFiles[index] = {};
  }
  this.selectedFiles[index][controlName] = file;
}

uploadPhoto(index: number, controlName: string) {
  const file = this.selectedFiles[index]?.[controlName];
  if (!file) {
    this.tostr.warning('Please select a file to upload');
    return;
  }

  // Use FormData to upload
  const formData = new FormData();
  formData.append('file', file);

  this.inwardService.uploadFile(formData).subscribe({
    next: (response: any) => {
      // Assuming response contains an `id` for uploaded photo
      const photoId = response.fileId;

      // Patch the form control with the returned id
      this.billEntries.at(index).get(controlName)?.setValue(photoId);

      // Clear the selected file for that field
      delete this.selectedFiles[index][controlName];

      this.tostr.success('File uploaded successfully');
    },
    error: (err) => {
      this.tostr.error('File upload failed');
      console.error(err);
    }
  });
}

viewPhoto(fileId: number) {
  // const url = this.inwardService.getFileUrl(photoId);

  // window.open(url, '_blank');

  this.inwardService.getFileById(fileId).subscribe({
      next: (response) => {
      const blob = response.body!;
      const url = window.URL.createObjectURL(blob);
      window.open(url); // 👈 opens in new tab for preview
    },
      error: (err) => {
      this.tostr.error('File Not Found');
    }
  });
}

  onSubmit() {
    if (this.inwardEntryForm.invalid) {
      this.inwardEntryForm.markAllAsTouched();
      return;
    }

    const payload = this.inwardEntryForm.value;
    console.log('Submitting payload:', payload);

    this.inwardService.createInwardEntry(payload).subscribe({
      next: (response) => {
        console.log('Inward entry created successfully', response);
        this.tostr.success('Inward Entry Added successfully');
        this.inwardEntryForm.reset();
        this.billEntries.clear();
        this.addBillEntry();
      },
      error: (error) => {
        console.error('Error creating inward entry:', error);
        // Handle error, show message etc.
      }
    });
  }
}
