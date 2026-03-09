import { Component, inject, OnInit } from '@angular/core';
import { DepartmentModel } from '../../models/Department.model';
import { FormsModule } from '@angular/forms';
import { MasterService } from '../../services/master.service';

@Component({
  selector: 'app-department',
  imports: [FormsModule],
  templateUrl: './department.component.html',
  styleUrl: './department.component.css'
})
export class DepartmentComponent implements OnInit {
OnDelete(id: number) {
const isDelete = confirm("Are you sure to delete this Department?");
if(isDelete){
  this.masterService.DeleteDept(id).subscribe({
  next:(result:any)=>{
    debugger;
    alert("Dept Delete Successfully");
    this.getAllDepartments();
    this.newDeptObj = new DepartmentModel();
  },
  error:(error:any)=>{
    debugger;
    alert(error.error);
  }
});

}

}

newDeptObj:DepartmentModel = new DepartmentModel();



OnReset() {
this.newDeptObj = new DepartmentModel();
}

OnEdit(data:DepartmentModel){
  debugger;
  const strData = JSON.stringify(data);  
  const parkObnk = JSON.parse(strData);
this.newDeptObj = parkObnk;
}


editDepartment(newDeptObj: DepartmentModel) {
debugger;
this.masterService.UpdateDept(newDeptObj).subscribe({
  next:(result:any)=>{
    debugger;
    alert("Dept Updates Successfully");
    this.getAllDepartments();
    this.newDeptObj = new DepartmentModel();
  },
  error:(error:any)=>{
    debugger;
    alert(error.error);
  }
});

}
ngOnInit(): void {
 this.getAllDepartments();
}

masterService = inject(MasterService);
deptList: DepartmentModel[] = [];


    

getAllDepartments(){
  this.masterService.getAllDept().subscribe({
    next:(result:any)=>{
    this.deptList = result;
    },
    error:(error:any)=>{
      alert(error.error.message);
    }
  })  
}

saveDepartment() {
  debugger;
this.masterService.SaveDept(this.newDeptObj).subscribe({
  next:(result:any)=>{
    debugger;
    alert("Dept Creates Successfully");
    this.getAllDepartments();
    this.newDeptObj = new DepartmentModel();
  },
  error:(error:any)=>{
    debugger;
    alert(error.error);
  }
});
}
}
