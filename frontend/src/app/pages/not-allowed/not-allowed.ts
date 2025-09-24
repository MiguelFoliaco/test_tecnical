import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { env } from '../../../env/env';

@Component({
  selector: 'app-not-allowed',
  imports: [MatIconModule],
  templateUrl: './not-allowed.html',
  styleUrl: './not-allowed.css'
})
export class NotAllowed {
  valScore = env.minScore
}
