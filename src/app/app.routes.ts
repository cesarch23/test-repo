import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';


export const routes: Routes = [
    {
        path:'',
        component: HomeComponent
    },
    {
        path: 'dialogs',
        children:[
            { 
                path:'dinamic',
                loadComponent: ()=> import('./pages/component/dinamic-dialog/dinamic-dialog.component').then(m=>m.DinamicDialogComponent)

             }

        ]
    },
    {
        path:'tables',
        children:[
            {
                path:'selection-checkbox',
                loadComponent:()=>import('./pages/tables/component/selection-checkbox/selection-checkbox.component').then(m=>m.SelectionCheckboxComponent)
            }

        ]
    },
    {
        path:'**',
        redirectTo:'tables/selection-checkbox',
    
    }
];
