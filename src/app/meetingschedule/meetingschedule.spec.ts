import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Meetingschedule } from './meetingschedule';

describe('Meetingschedule', () => {
  let component: Meetingschedule;
  let fixture: ComponentFixture<Meetingschedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Meetingschedule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Meetingschedule);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
