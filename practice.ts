import { Component,Input ,Output,EventEmitter} from '@angular/core';

interface order{
  id:number,
  food_name:string,
  name:string,
  status:'pending'|'delivered'
  
}


@Component({
  selector: 'app-practice',
  imports: [],
  templateUrl: './practice.html',
  styleUrl: './practice.css',
})
export class Practice {

  @Input() order_data!: order[];
  @Output()  data_updated= new EventEmitter<order[]>()

  updated_data! : order[];

  changestatus(id:number): void{
    console.log(this.order_data)
    const updated_data = this.order_data.map((update):order =>{
      if(update.id === id){
        if(update.status === 'delivered'){
          return{...update, status : 'pending'}
        }else{
          return{...update, status : 'delivered'}
        }
        
      }else{
        return(update)
      }
    
    }) 
    this.data_updated.emit(updated_data)
    console.log(this.order_data)
  }
  

}
