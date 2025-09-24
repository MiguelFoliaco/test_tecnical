import { patchState, signalStore, withMethods, withState, } from '@ngrx/signals'
import { rxMethod } from '@ngrx/signals/rxjs-interop'
import { GithubNotFound, GithubUser, GithubUserOnly, GithubUserResponse } from "../../types/github"
import { forkJoin, Observable, pipe, switchMap } from 'rxjs'
import { tapResponse } from '@ngrx/operators'
import { inject } from '@angular/core'
import { GithubService } from '../services/github'

export type GlobalState = {
  usersResponse: GithubUserResponse;
  user: GithubUser | null;
  usersAllData: (GithubUserOnly | GithubNotFound)[];
  loading: boolean;
  error: GithubNotFound;
}

const initialState: GlobalState = {
  usersResponse: {
    total_count: 0,
    incomplete_results: false,
    items: []
  },
  error: {} as GithubNotFound,
  usersAllData: [],
  user: null,
  loading: false,
}

export const GlobalState = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  withMethods((store, githubService = inject(GithubService)) => ({
    loadUsers: rxMethod<{ username: string, page: number, per_page: number, callback?: () => void, errorFn?: () => void }>(
      pipe(
        switchMap((props) => githubService.searchUser(props.username, props.page, props.per_page).pipe(
          tapResponse({
            next: (data: GithubUserResponse | GithubNotFound) => {
              if (Object.keys(data).includes('message')) {
                return patchState(store, { usersResponse: { total_count: 0, incomplete_results: false, items: [] }, error: data as GithubNotFound })
              }
              patchState(store, { error: {} as GithubNotFound });
              patchState(store, { usersResponse: data as GithubUserResponse })
              if (props.callback) props.callback()
            },
            error: (error: GithubNotFound) => {
              patchState(store, { error: error, usersResponse: { total_count: 0, incomplete_results: false, items: [] } })
              if (props.errorFn) props.errorFn()
            }
          })
        ))
      )
    ),
    loadUserAllData: rxMethod<{ usernames: string[], callback?: () => void, errorFn?: (error: GithubNotFound) => void }>(
      pipe(
        switchMap((props) => {
          const calls = props.usernames.map(username =>
            githubService.getUserByUsername(username)
          );

          return forkJoin(calls).pipe(
            tapResponse({
              next: (users) => {
                patchState(store, {
                  usersAllData: users.map(u => {
                    if (u.error) {
                      patchState(store, { error: u.error });
                      return u.error;
                    }
                    patchState(store, { error: {} as GithubNotFound });
                    return u.data!
                  })
                });
                props.callback?.();

              },
              error: (error: GithubNotFound) => {
                patchState(store, { error });
              }
            })
          );
        })
      )
    ),

    removeError: () => patchState(store, { error: {} as GithubNotFound }),

  }))
)
