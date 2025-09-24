import { Component, inject, signal, } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GithubUserOnly } from '../../../types/github';
import { GithubService } from '../../services/github';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-details',
  imports: [MatIconModule],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
  providers: [GithubService]
})
export class UserDetails {

  readonly id: string;
  readonly username: string;
  private route = inject(ActivatedRoute);
  private githubService = inject(GithubService);
  loading = signal(true);
  user = signal<GithubUserOnly | undefined>(undefined)
  error = signal('');

  constructor() {
    this.id = this.route.snapshot?.params['user_id'];
    this.username = this.route.snapshot?.params['username'];

    if (this.username) {
      this.getUser()
    }
    else {
      this.user.set(undefined);
      this.error.set('User not found');
    }
  }

  private async getUser() {
    this.githubService.getUserByUsername(this.username)
      .subscribe(res => {
        if (!res?.data && res?.error) {
          this.user.set(undefined);
          this.loading.set(false);
          return this.error.set(res?.error.message);
        }
        if (!res.data) {
          this.user.set(undefined);
          this.loading.set(false);
          return this.error.set('User not found');
        }
        this.user.set(res.data);
        this.error.set('');
        this.loading.set(false);
      })
  }


  milToText(value: number) {
    return `${(value) > 1000 ? ((value) / 1000).toFixed(1) + 'k' : value}`;
  }

  goBack() {
    window.history.back();
  }


}
