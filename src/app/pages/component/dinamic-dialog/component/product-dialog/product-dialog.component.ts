import { Component } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { ReactiveFormsModule } from '@angular/forms';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ConstantPool } from '@angular/compiler';


@Component({
  selector: 'app-product-dialog',
  imports: [
    InputTextModule,
    ReactiveFormsModule,
    FloatLabelModule,

  ],
  templateUrl: './product-dialog.component.html',
  styleUrl: './product-dialog.component.css',
  standalone:true,
  
})
export class ProductDialogComponent {

  constructor(){
    console.log('open dialog')
  }
}
