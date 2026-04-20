import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Optional, Output } from '@angular/core';
import { ControlContainer, FormControl, FormGroupDirective, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-dropdown-field',
  imports: [FormsModule, CommonModule, ReactiveFormsModule],
  templateUrl: './dropdown-field.html',
})
export class DropdownField {
  @Input() label = '';
  @Input() controlName = '';
  @Input() options: { value: any; label: string }[] = [];

  @Output() onSelectionChanges = new EventEmitter<any>();

  onValueChange(event: any) {
     const selectedValue = (event.target as HTMLSelectElement).value;
    // this.onchanges.emit(selectedValue);
    this.onSelectionChanges.emit(selectedValue);
  }

  formControl!: FormControl;

  constructor(@Optional() private controlContainer: ControlContainer) {}

  ngOnInit() {
    const formGroup = this.controlContainer?.control as FormGroupDirective | any;
    if (formGroup && this.controlName) {
      this.formControl = formGroup.get(this.controlName) as FormControl;
    } else {
      throw new Error('controlName must be provided and component must be inside a formGroup');
    }
  }
}
