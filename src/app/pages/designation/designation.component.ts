import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-designation',
  imports: [FormsModule,CommonModule],
  templateUrl: './designation.component.html',
  styleUrl: './designation.component.css'
})
export class DesignationComponent {
newDesigObj:any = {
  designationId:0,
  departmentId:'',
  designationName:''
};

deptList:any[]=[];
designationList:any[]=[];

saveDesignation(){
  console.log("Save clicked");
}

updateDesignation(){
  console.log("Update clicked");
}

deleteDesignation(id:number){
  console.log("Delete",id);
}

onEdit(item:any){
  this.newDesigObj = {...item};
}

}