export class BillModel {
  billEntryId!: number;
  billNumber!: string;
  billPhotoId!: number;
  vehicleDetailPhotoId!: number;
  vehicleMaterialPhotoId!: number;
  extraPhotoId!: number;
  isBillInwarded!: boolean;
  billInwardDt!: Date;

  inwardEntryId!: number;
  partyName!: string;
  entryDate!: Date;
  entryTime!: Date;
}
