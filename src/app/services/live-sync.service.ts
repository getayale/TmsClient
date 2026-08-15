import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';
import { Subject } from 'rxjs';

export interface EnrollmentStatusEvent {
  id: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

@Injectable({ providedIn: 'root' })
export class LiveSyncService {
  private platformId = inject(PLATFORM_ID);
  private connection: HubConnection | null = null;
  private eventsSubject = new Subject<EnrollmentStatusEvent>();

  events$ = this.eventsSubject.asObservable();

  // Private mutable signal + public read-only signal
  private _connectionState = signal<'connected' | 'reconnecting' | 'disconnected'>('disconnected');
  readonly connectionState = this._connectionState.asReadonly();

  connect(): void {
    if (this.connection || !isPlatformBrowser(this.platformId)) {
      return;
    }

    this.connection = new HubConnectionBuilder()
      .withUrl('/hubs/tms')
      .withAutomaticReconnect([0, 2000, 10000, 30000])
      .build();

    // Event listeners
    this.connection.on(
      'ReceiveEnrollmentStatusUpdated',
      (enrollmentId: string, status: 'Pending' | 'Approved' | 'Rejected') => {
        this.eventsSubject.next({ id: enrollmentId, status });
      }
    );

    // Connection lifecycle hooks
    this.connection.onreconnecting((error) => {
      this._connectionState.set('reconnecting');
      console.warn('Reconnecting…', error);
    });

    this.connection.onreconnected((connectionId) => {
      this._connectionState.set('connected');
      console.log('Reconnected', connectionId);
    });

    this.connection.onclose((error) => {
      this._connectionState.set('disconnected');
      console.error('SignalR connection closed permanently:', error);
      this.connection = null;
    });

    // Start connection
    this.connection
      .start()
      .then(() => {
        this._connectionState.set('connected');
        console.log('SignalR connected');
      })
      .catch((err) => {
        console.error('SignalR connection error:', err);
        this._connectionState.set('disconnected');
        this.connection = null;
      });
  }

  disconnect(): void {
    if (this.connection) {
      this.connection.stop();
      this.connection = null;
      this._connectionState.set('disconnected');
    }
  }
}