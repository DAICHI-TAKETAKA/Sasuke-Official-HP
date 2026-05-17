import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // 💡ルートを動かすための部品を読み込む

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // 💡ここで「使っていいよ」と許可を出す
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App{
  title = 'Sasuke-Official-HP';
}