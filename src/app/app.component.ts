import { Component, OnInit } from '@angular/core';
import { WsService } from './services/ws.service';

@Component({
  selector: 'app-root',
   templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  detections: any;

  constructor(private wsService: WsService) {}

  ngOnInit() {
    this.wsService.connect();
    this.wsService.detections$.subscribe(data => {
      if (data) this.detections = data;
    });
  }
}
