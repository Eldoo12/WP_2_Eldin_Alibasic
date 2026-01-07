import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('activeUser') || '{}');

    if (user?.theme) {
      document.body.className = 'theme-' + user.theme;
    }
  }
}
