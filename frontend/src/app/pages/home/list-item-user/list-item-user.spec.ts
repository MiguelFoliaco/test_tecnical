import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListItemUser } from './list-item-user';

describe('ListItemUser', () => {
  let component: ListItemUser;
  let fixture: ComponentFixture<ListItemUser>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListItemUser]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListItemUser);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
