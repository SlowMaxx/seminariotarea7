import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  isPlaying = false;
  currentTime = '06:20';
  totalTime = '20:00';
  progress = 31;
  searchText = '';

  tags = [
    { name: 'Architecture', active: false },
    { name: 'Beauty', active: false },
    { name: 'Business', active: true },
    { name: 'Car', active: true },
    { name: 'Communication', active: false },
    { name: 'Education', active: true }
  ];

  subscribers = [
    {
      name: 'Crafts Corner',
      count: '823K',
      avatar: 'https://i.pravatar.cc/150?img=6',
      verified: true
    },
    {
      name: 'Zone Explorers',
      count: '75K',
      avatar: 'https://i.pravatar.cc/150?img=7',
      verified: false
    }
  ];

  togglePlay() {
    this.isPlaying = !this.isPlaying;
  }

  toggleTag(index: number) {
    this.tags[index].active = !this.tags[index].active;
  }

  clearSearch() {
    this.searchText = '';
  }
}
