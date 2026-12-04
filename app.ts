import { Component, signal } from '@angular/core';
import { Practice } from './components/practice/practice';

interface order{
  id:number,
  food_name:string,
  name:string,
  status:'pending'|'delivered'
  
}


@Component({
  selector: 'app-root',
  imports: [Practice],
  template: `
    <app-practice 
      [order_data]="orders" 
      (data_updated)="receivedmessage($event)">
    </app-practice>
    <button (click)="show()" class="btn"> show data</button>
  `


//<app-order-card [glovo]="glovovalue" (data_updated)="receivedmessage($event)"></app-order-card>
  
})
export class App {
  protected readonly title = signal('my-app');
  glovovalue = "hello glovo";
  receivedText: string = '';


  orders : order[] = [
    {id:1 , food_name:' pizza ' , name:' ali ali ' , status:'pending'},
    {id:2 , food_name:' panin ', name:' mehdi ',status:'delivered'},
    {id:3, food_name:' pizza ' , name:' rachid ', status:'pending'}
  ]
  
  
  receivedmessage(message: order[]) {
    this.orders =  message;
  }

  show():void{
    console.log(this.orders)
  }
}