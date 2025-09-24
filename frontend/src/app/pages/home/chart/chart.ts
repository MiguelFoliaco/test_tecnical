import { Component, effect, ElementRef, inject, signal, ViewChild } from "@angular/core";
import { Chart } from 'chart.js/auto'
import { GlobalState } from "../../../store";
import { GithubUserOnly } from "../../../../types/github";
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-chart',
  templateUrl: './chart.html',
  standalone: true,
  imports: [MatIconModule]
})
export class BarChartComponent {

  @ViewChild('chart') chart!: ElementRef<HTMLCanvasElement>;
  chartInstance: Chart | null = null;
  globalStore = inject(GlobalState);
  disabled = signal(true);
  show = signal(false);

  constructor() {
    effect(() => {
      const users = this.globalStore.usersResponse().items;
      console.log(users)
      if (users.length > 0 && this.chart) {
        this.disabled.set(false)
      }
      else {
        this.disabled.set(true)
      }


      if (this.show()) {
        this.create();
      }
    })
  }

  showChart() {

    console.log("validate", this.show() && this.globalStore.usersAllData().length > 0)

    if (this.show() && this.globalStore.usersAllData().length > 0) {
      if (this.globalStore.usersResponse().items.length === this.globalStore.usersAllData().length) {
        this.globalStore.loadUserAllData({
          usernames: this.globalStore.usersResponse().items.map(u => u.login)
        })
      }
    }

    else if (this.show() === false) {
      this.show.set(true);
      this.globalStore.loadUserAllData({
        usernames: this.globalStore.usersResponse().items.map(u => u.login)
      })
      return
    }
    else {
      return this.show.set(false);
    }
  }




  create() {
    const users = this.globalStore.usersAllData();
    if (!this.chart) return;
    if (this.chartInstance) {
      this.chartInstance.destroy();
    }
    const allUserWithCompletedData = users;

    const labelsAndFollowers: { login: string, followers: number }[] = [];

    for (const user of allUserWithCompletedData) {
      if (Object.keys(user).includes('message')) {
        return;
      }
      const _user = user as GithubUserOnly;
      labelsAndFollowers.push({
        login: _user.login,
        followers: _user.followers
      });
    }
    this.chartInstance = new Chart(this.chart.nativeElement, {
      type: 'bar',
      data: {
        labels: labelsAndFollowers.map(u => u.login),
        datasets: [{
          label: '# of Users',
          data: labelsAndFollowers.map(u => u.followers ?? 1),
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          y: { beginAtZero: true }
        }
      }
    });
  }

}
