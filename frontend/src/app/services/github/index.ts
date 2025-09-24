import { Injectable } from '@angular/core';
import { GithubNotFound, GithubUserOnly, GithubUserResponse } from '../../../types/github';
import { defer, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GithubService {

  private urlBase = 'https://api.github.com/';

  searchUser(username: string, page: number = 1, per_page: number = 10): Observable<GithubUserResponse> {
    return defer(() => {
      return fetch(`${this.urlBase}search/users?q=${username}&page=${page}&per_page=${per_page}`)
        .then(res => res.json())
    })
  }

  getUserByUsername(username: string): Observable<{ data?: GithubUserOnly, error?: GithubNotFound }> {

    return defer(() => {
      return fetch(`${this.urlBase}users/${username}`)
        .then(res => res.json())
        .then(data => {
          if (data.message) {
            return {
              error: data as GithubNotFound,
            };
          }
          return {
            data: data as GithubUserOnly
          };
        })
        .catch(err => ({ error: (err || { message: 'An unexpected problem occurred, try again later.' }) as GithubNotFound }));
    })
  }


  async getUserScore(username: string): Promise<number> {
    const res = await fetch(`${this.urlBase}search/users?q=${username}&per_page=1`)
    const data = await res.json();
    return data?.items[0] || { score: 0 };
  }
}
