import { Routes } from '@angular/router';
import { HelloWorld } from './hello-world/hello-world';
import { Profile } from './profile/profile';
import { Friend } from './friend/friend';
import { Status } from './status/status';

export const routes: Routes = [
  {
    path: '',

    redirectTo: 'hello-world',
    pathMatch: 'full',
  }, // default route

  { path: 'hello-world', component: HelloWorld },
  {
    path: '',

    redirectTo: 'profile',
    pathMatch: 'full',
  }, // default route

  { path: 'profile', component: Profile },

  {
    path: '',

    redirectTo: 'status',
    pathMatch: 'full',
  }, // default route

  { path: 'status', component: Status },

  {
    path: '',

    redirectTo: 'friend',
    pathMatch: 'full',
  }, // default route

  { path: 'friend', component: Friend },
];
