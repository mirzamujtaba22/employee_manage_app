import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { DepartmentModel } from '../models/Department.model';

@Injectable({
  providedIn: 'root'
})
export class MasterService {
 
apiUrl: string = 'https://localhost:7001/api/';
http=inject(HttpClient);


 constructor() { }

 getAllDept(){
   return this.http.get(this.apiUrl + 'DepartmentMaster/GetAllDepartments');
 }

 SaveDept(obj:DepartmentModel){
     return this.http.post(this.apiUrl + 'DepartmentMaster/AddDepartment',obj);
 }

 UpdateDept(newDeptObj:DepartmentModel){
  debugger;
     return this.http.put(this.apiUrl + 'DepartmentMaster/UpdateDepartment',newDeptObj);
 }

 DeleteDept(id: number){
debugger;
     return this.http.delete(this.apiUrl + 'DepartmentMaster/DeleteDepartment/' + id);
 }
}
 
