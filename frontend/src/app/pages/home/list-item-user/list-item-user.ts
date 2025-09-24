import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GithubUser } from '../../../../types/github';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-list-item-user',
  imports: [MatIconModule, RouterLink],
  templateUrl: './list-item-user.html',
  styleUrl: './list-item-user.css',
})
export class ListItemUser {
  @Input() user!: GithubUser;

}
