import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-user-component',
  imports: [],
  templateUrl: './user-component.html',
  styleUrl: './user-component.css',
})
export class UserComponent implements OnInit {
  user:any;
  route = inject(ActivatedRoute)

  ngOnInit() {
    this.route.queryParams.subscribe(data => { this.user = data });
  }
}
