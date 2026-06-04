import { Injectable } from '@angular/core';
import { IEnumProduct, Iproduct, IRes } from '../modals/product';
import { observable, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {


  productArr: Array<Iproduct> = [
    {
      pName: 'Samsung M31',
      Pdetail: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus: IEnumProduct.Inprogress,
      pId: '123'
    },
    {
      pName: 'Iphone 16',
      Pdetail: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus: IEnumProduct.Dispatch,
      pId: '1235'
    },

    {
      pName: 'One plus',
      Pdetail: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quas.',
      pStatus: IEnumProduct.Delivered,
      pId: '126663'
    },
  ];
  constructor() { }

  getdata(): Observable<Iproduct[]> {
    return of(this.productArr)
  }

  checkstatuschange(id: string, status: IEnumProduct): Observable<string> {
    this.productArr.forEach(ele => {
      if (ele.pId === id) {
        ele.pStatus = status
      }
    })
    return of(`The product is ${status}`)
  }

  Addproduct(prd : Iproduct) : Observable<IRes<Iproduct>>{
    this.productArr.push(prd)

    return of({
      msg : `The product is added successfully!!!`,
      data : prd
    })
  }
}
