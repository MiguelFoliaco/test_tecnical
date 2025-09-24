import { Component, effect, inject, signal } from '@angular/core';
import { MainSearch } from './main-search/main-search';
import { MatIconModule } from '@angular/material/icon';
import { BarChartComponent } from './chart/chart';
import { GlobalState } from '../../store';

@Component({
  selector: 'app-home',
  imports: [MainSearch, BarChartComponent, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  globalStore = inject(GlobalState)
  error = signal('')

  constructor() {
    effect(() => {
      if (this.globalStore.error()?.message) {
        const msg = this.globalStore.error()?.message
        console.log(msg)
        if (!msg) {
          this.error.set('An unexpected problem occurred, try again later.')
        } else {
          this.error.set(msg)
        }
      }

    })
  }


  closeAlert() {
    this.error.set('')
    this.globalStore.removeError()
  }

}
