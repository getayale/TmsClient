import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { EnrollmentStore } from './store/enrollment.store';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {

  private store = inject(EnrollmentStore);


  ngOnInit(): void {

    // Load initial enrollment data
    this.store.loadEnrollments(1);

    // Start SignalR real-time synchronization
    this.store.listenForLiveUpdates();

  }

}