import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { TopNav } from './components/top-nav/top-nav';
import { SideNav } from './components/side-nav/side-nav';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopNav, MatSidenavModule, SideNav],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  private breakpointObserver = inject(BreakpointObserver)
  protected readonly title = signal('Sales Management');
  public drawerMode: 'side' | 'over' = 'side';

  @ViewChild('sidenav') sidenav!: MatSidenav;

  ngOnInit(): void {
    this.breakpointObserver
      .observe([`(max-width: 1280px)`])
      .subscribe((result) => {
        this.drawerMode = result.matches ? 'over' : 'side';
      });
  }
}
