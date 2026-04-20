import { Component, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  userLogged = false;

  constructor(
    private route: Router
  ){
    this.route.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        if (event.urlAfterRedirects === '/login') {
          console.log(event.url)
          localStorage.clear();
        }
        this.checkUser();
      }
    });
  }

  ngOnInit(): void {
    this.checkUser();
  }

  checkUser() {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      this.userLogged = false;
      localStorage.clear();
      return;
    }

    this.userLogged = true;
  }

  logout(){
    localStorage.clear();
    this.route.navigate(['/login']);
  }
}
