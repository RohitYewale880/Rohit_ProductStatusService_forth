import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/modals/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-form',
  templateUrl: './prd-form.component.html',
  styleUrls: ['./prd-form.component.scss']
})
export class PrdFormComponent implements OnInit {

  @ViewChild('prdform') prdform! : NgForm
  constructor(
    private prdservice: ProductService,
    private snkabar: SnakbarService
  ) { }

  ngOnInit(): void {
  }

  addproduct() {
    if(this.prdform.valid){
      let obj : Iproduct = {
        ...this.prdform.value, pId : Date.now().toString()
      }

      this.prdservice.Addproduct(obj).subscribe(res => {
        this.snkabar.OpenSnakbar(res.msg)
        this.prdform.reset()
      })
    }
  }
}
