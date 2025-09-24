import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { GithubService } from '../../../services/github';
import { map } from 'rxjs';
import { env } from '../../../../env/env';

export const scoreMinGuard: CanActivateFn = (route) => {

  const github = inject(GithubService);
  const router = inject(Router);
  if (env.minScore === 0) {
    return true
  }
  return github.searchUser(route.params['username']).pipe(
    map(result => {
      console.log(result)
      if (result.items[0].score > env.minScore) {
        return true;
      }
      else {
        router.navigate(['/not-allowed'])
        return false;
      }
    })
  );
};
