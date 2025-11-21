import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Login } from './login/login';

export const routes: Routes = [
    {path: '', component: Home },
    {path: "about", component: About  },
    {path: "contact", component: Contact  },
    {path: "home", component: Home   },
    {path: "login", component: Login  },
];
