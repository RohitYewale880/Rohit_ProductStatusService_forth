import { Component, OnInit } from '@angular/core';
import { IEnumProduct, Iproduct } from 'src/app/modals/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-list',
  templateUrl: './prd-list.component.html',
  styleUrls: ['./prd-list.component.scss']
})
export class PrdListComponent implements OnInit {

  prddata! :Array<Iproduct>
  status = IEnumProduct
  constructor(
    private prdservice : ProductService,
    private snkabar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.prdservice.getdata().subscribe(res =>{
      this.prddata = res
    })
  }

  trafun(ind : number, pro : Iproduct){
    return pro.pId
  }

  onstatuschange(id : string, status : IEnumProduct){
    this.prdservice.checkstatuschange(id, status).subscribe(res => {
      this.snkabar.OpenSnakbar(res)
    })
  }
}
