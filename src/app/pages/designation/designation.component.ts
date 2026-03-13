import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../services/master.service';
import { DesignationModel } from '../../models/Designation.model';

@Component({
  selector: 'app-designation',
  imports: [FormsModule,CommonModule],
  templateUrl: './designation.component.html',
  styleUrl: './designation.component.css'
})
export class DesignationComponent {
newDesigObj:any = {
  designationId:0,
  departmentId:0,
  designationName:''
};

deptList:any[]=[];
designationList:DesignationModel[]=[];
masterService = inject(MasterService);

saveDesignation(){
debugger;
this.masterService.SaveDesignation(this.newDesigObj).subscribe({
  next:(result:any)=>{
    debugger;
    alert("Designation Creates Successfully");
    this.getAllDesignations();
    this.newDesigObj = new DesignationModel();
  },
  error:(error:any)=>{
    debugger;
    alert(error.error);
  }
});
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


ngOnInit(): void {
 this.getAllDesignations();
  this.getAllDepartments(); 
}


getAllDepartments(){
  this.masterService.getAllDept().subscribe({
    next:(result:any)=>{
      this.deptList = result;
    },
    error:(error:any)=>{
      alert(error.error);
    }
  })
}

getAllDesignations(){
  debugger;
  this.masterService.getAllDesignations().subscribe({
    next:(result:any)=>{
    this.designationList = result;
    },
    error:(error:any)=>{
      alert(error.error.message);
    }
  })  
}
}