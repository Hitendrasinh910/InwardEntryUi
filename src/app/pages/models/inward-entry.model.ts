export class InwardEntryModel {
  partyName!: string;
  billEntries!: BillEntryModel[];
}
export class BillEntryModel {
  billNumber!: string;
  billPhotoId?: number;
  vehicleDetailPhotoId?: number;
  vehicleMaterialPhotoId?: number;
  extraPhotoId?: number;
}
