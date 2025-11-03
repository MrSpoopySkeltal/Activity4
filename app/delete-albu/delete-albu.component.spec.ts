import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteAlbuComponent } from './delete-albu.component';

describe('DeleteAlbuComponent', () => {
  let component: DeleteAlbuComponent;
  let fixture: ComponentFixture<DeleteAlbuComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DeleteAlbuComponent]
    });
    fixture = TestBed.createComponent(DeleteAlbuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
