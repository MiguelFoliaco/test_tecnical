import { Component, inject, signal, } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms'
import { MatIconModule } from '@angular/material/icon';
import { ListItemUser } from '../list-item-user/list-item-user';
import { Location } from '@angular/common';
import { GlobalState } from '../../../store';

@Component({
  selector: 'app-main-search',
  templateUrl: './main-search.html',
  styleUrl: './main-search.css',
  providers: [],

  imports: [MatIconModule, ReactiveFormsModule, ListItemUser],
})
export class MainSearch {

  public location = inject(Location);
  readonly perPage = 10;
  searchValue = new FormControl('');
  globalStore = inject(GlobalState);
  currentPage = signal(1);
  loading = signal(false);
  availableButtonNext = signal(false);
  availableButtonPrev = signal(false);
  validated = signal('');


  constructor() {
    const path = this.location.path();
    const url = new URLSearchParams(path);
    const q = url.get('q')
    if (q) {
      this.searchValue.setValue(q);
      this.searchUser();
    }
  }


  async searchUser() {
    if (this.loading()) return
    if (this.searchValue.value === '' || (this.searchValue.value || '').length < 4 || this.searchValue.value === null) return this.validated.set('Please enter at least 4 characters');
    this.validated.set('');
    this.loading.set(true);
    this.location.replaceState(`?q=${this.searchValue.value}`);

    this.globalStore.loadUsers({
      username: this.searchValue.value, page: this.currentPage(), per_page: this.perPage, callback: () => {
        this.loading.set(false);
        this.paginationControl();
      }
    })

  }

  searchUserText() {
    this.currentPage.set(1);
    this.searchUser();
  }

  searchSuggestions(value: string) {
    this.searchValue.setValue(value);
    this.currentPage.set(1);
    this.searchUser();
  }

  private paginationControl() {

    if (this.globalStore.usersResponse().total_count === 0) {
      this.availableButtonPrev.set(false);
      this.availableButtonNext.set(false);
      return;
    }


    if (this.globalStore.usersResponse().total_count === 1) {
      this.availableButtonPrev.set(false);
      this.availableButtonNext.set(false);
      return;
    }
    if (this.currentPage() < (this.globalStore.usersResponse().total_count / this.perPage)) {
      this.availableButtonNext.set(true);
      if (this.currentPage() > 1) {
        this.availableButtonPrev.set(true);
      } else {
        this.availableButtonPrev.set(false);
      }
    }
  }

  prev() {
    if (this.currentPage() > 1) {
      this.currentPage.set(this.currentPage() - 1);
      this.searchUser();
    }
  }

  next() {
    if (this.currentPage() < this.globalStore.usersResponse().total_count / this.perPage) {
      this.currentPage.set(this.currentPage() + 1);
      this.searchUser();
    }
  }

}
