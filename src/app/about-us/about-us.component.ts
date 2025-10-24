import { Component } from '@angular/core';
import { NgForOf } from '@angular/common';
@Component({
  selector: 'app-about-us',
  imports: [],
   standalone: true,
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.css']
})
export class AboutUs {
     title = "About me";
    description = "I am doing this assignment because I want to learn Angular";
    contactName = "Dimash";
    contactEmail = "ddd@example.com";
    contactPhone = "+1 (111) 111-1111";
    showMessage() {
        alert('Hello! Welcome to my page 😊');
    }
    images = [
    'https://d3hk6w1rfu80ox.cloudfront.net/media/uploads/listings/fY0dK90EIkAL.png',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8J8472HnOeb0tRj-IXwqQACadsxfdstlGow&s',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrWAFfSaXnB6wMY3fayvV1T2h5NonlbfZfMg&s'
  ];

  currentIndex = 0;

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.images.length;
  }

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.images.length) % this.images.length;
  }
  likes = 0;

   addLike() {
    this.likes++;

}
}
