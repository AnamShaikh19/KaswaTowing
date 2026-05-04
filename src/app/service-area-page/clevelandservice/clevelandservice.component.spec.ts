import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClevelandserviceComponent } from './clevelandservice.component';

describe('ClevelandserviceComponent', () => {
  let component: ClevelandserviceComponent;
  let fixture: ComponentFixture<ClevelandserviceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClevelandserviceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ClevelandserviceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
