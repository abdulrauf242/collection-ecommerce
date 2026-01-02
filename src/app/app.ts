import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Foooter } from './foooter/foooter';


@Component({
  selector: 'app-root', 
  standalone: true,
  imports: [RouterOutlet, Header, Foooter],
  templateUrl: './app.html', 
  styleUrls: ['./app.css'],
})
export class App {
  
}
