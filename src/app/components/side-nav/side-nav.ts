import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-side-nav',
  imports: [RouterModule],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.css',
})
export class SideNav {
  public links = [
    {
      path: '/',
      label: 'Sales',
    },
    {
      path: '/daily-sales',
      label: 'Daily Sales Summary',
    },
    {
      path: '/monthly-sales',
      label: 'Monthly Sales Sales',
    },
    {
      path: '/purchases',
      label: 'Purchases',
    },
  ];
}
