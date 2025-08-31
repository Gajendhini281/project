import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-meetingschedule',
  standalone: false,
  templateUrl: './meetingschedule.html',
  styleUrl: './meetingschedule.css'
})
export class Meetingschedule {
  meeting = { 
    id:'',
    meetingTopic: '', 
    numberOfPeople: null, 
    startTime: '', 
    phoneNumber: '', 
    modeOfMeeting: '' 
  };

  message: string = '';   //

  constructor(private http: HttpClient) {}

  save() {
    this.http.post('http://localhost:3000/meetings', this.meeting)
      .subscribe(
        (response: any) => {
          if (response.success) {
            this.message = 'Meeting created successfully!';
            this.meeting = { 
              id:'',
              meetingTopic: '', 
              numberOfPeople: null, 
              startTime: '', 
              phoneNumber: '', 
              modeOfMeeting: '' 
            };
          } else {
            this.message = 'Failed to create meeting';
          }
        },
        (error) => {
          console.error('Error creating meeting', error);
          this.message = 'Server error. Please try again later.';
        }
      );
  }
}