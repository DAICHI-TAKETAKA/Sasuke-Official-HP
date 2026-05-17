import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';




@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  onReserve() {
    alert('サスケ・レンタカー予約システムは現在準備中です！');
  }
}

