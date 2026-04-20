import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountEntry } from './account-entry';

describe('AccountEntry', () => {
  let component: AccountEntry;
  let fixture: ComponentFixture<AccountEntry>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountEntry]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountEntry);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
