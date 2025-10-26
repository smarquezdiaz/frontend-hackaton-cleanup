import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WsService {
  private ws!: WebSocket;
  public detections$ = new BehaviorSubject<any>(null);

  connect() {
    this.ws = new WebSocket('ws://localhost:8765');

    this.ws.onopen = () => console.log('Conectado al WebSocket');
    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      this.detections$.next(data);
    };

    this.ws.onclose = () => console.log('WebSocket cerrado');
    this.ws.onerror = (err) => console.error('Error WebSocket', err);
  }
}
