import { Component } from '@angular/core';
import { Navbar } from '../../components/navbar/navbar';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [Navbar],
  templateUrl: './admin.html',
  styleUrl: './admin.css'
})
export class Admin {}