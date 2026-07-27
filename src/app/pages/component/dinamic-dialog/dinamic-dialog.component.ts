import { Component, inject } from '@angular/core';
import { ProductDialogComponent } from './component/product-dialog/product-dialog.component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
@Component({
  selector: 'app-dinamic-dialog',
  imports: [
    ButtonModule,
    DialogModule,
    DynamicDialogModule,
],
  templateUrl: './dinamic-dialog.component.html',
  styleUrl: './dinamic-dialog.component.css',
  standalone:true,
  providers:[DialogService]
})
export class DinamicDialogComponent {
  private dialogService = inject(DialogService)

  show(){
    this.dialogService.open(ProductDialogComponent,{
      header:'Add product',
      dismissableMask: true,
      modal:true,
    });
  }
}
