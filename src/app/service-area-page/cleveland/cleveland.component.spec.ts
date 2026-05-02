import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClevelandComponent } from './cleveland.component';

describe('ClevelandComponent', () => {
  let component: ClevelandComponent;
  let fixture: ComponentFixture<ClevelandComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClevelandComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClevelandComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
