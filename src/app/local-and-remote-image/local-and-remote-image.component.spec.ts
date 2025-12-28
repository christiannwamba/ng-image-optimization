import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LocalAndRemoteImageComponent } from './local-and-remote-image.component';

describe('LocalAndRemoteImageComponent', () => {
  let component: LocalAndRemoteImageComponent;
  let fixture: ComponentFixture<LocalAndRemoteImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LocalAndRemoteImageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LocalAndRemoteImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
