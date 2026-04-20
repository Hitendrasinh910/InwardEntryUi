import { Component } from '@angular/core';
import { InwardService } from '../services/inward.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-bill-detail',
  imports: [],
  templateUrl: './bill-detail.html',
  styleUrl: './bill-detail.scss'
})
export class BillDetail {
  id = 0;
  title = 'Bill Detail';
  billNumber = '';
  billPhotoId = 0;
  vehicleDetailId = 0;
  vehicleMaterialId = 0;
  extraPhotoId = 0;
  partyName = '';

  constructor(
    private inwardService: InwardService,
    private modalService: NgbActiveModal,
    private toastr: ToastrService,
  ){

  }

  ngOnInit(): void {
    this.patchData();
  }

  close() {
    this.modalService.close();
  }

  previewFile(fileId: number) {    
    console.log(fileId)
    if(fileId>0){
      this.inwardService.getFileById(fileId).subscribe(response => {
        const blob = response.body!;
        const url = window.URL.createObjectURL(blob);
        window.open(url);
      });
    }else{
      this.toastr.warning('File Not available')
    }
  }

  patchData() {
    if (this.id > 0) {
      this.inwardService.getBillById(this.id).subscribe({
        next: (data) => {
          this.billNumber = data.billNumber;
          this.billPhotoId = data.billPhotoId;
          this.vehicleDetailId = data.vehicleDetailPhotoId;
          this.vehicleMaterialId = data.vehicleMaterialPhotoId;
          this.extraPhotoId = data.extraPhotoId;
          this.partyName = data.partyName;
        },
        error: (err) => {
          console.error('Error loading Location', err);
        },
      });
    }
  }

}
