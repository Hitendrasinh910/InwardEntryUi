import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InwardEntry } from './inward-entry';

describe('InwardEntry', () => {
  let component: InwardEntry;
  let fixture: ComponentFixture<InwardEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InwardEntry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InwardEntry);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
