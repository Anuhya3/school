import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { DomSanitizer } from '@angular/platform-browser';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-teachers-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './teachers-dashboard.html',
  styleUrl: './teachers-dashboard.scss'
})
export class TeachersDashboard {
  teachers: any = [];
  selectedTeacher: any = null;
  id: any = '';
  isEdit: boolean = false;

  ngOnInit(){
    window.scrollTo(0,0);
    this.onLoad();
  }

  constructor(private apiService: Api,  private sanitizer: DomSanitizer, private fb: FormBuilder){
    this.selectedTeacher = this.fb.group({
      name: ['', Validators.required],
      subject: ['', Validators.required],
      designation: ['', Validators.required],
      bio: ['', Validators.required],
      image: ['', Validators.required],
    });
  }

  sanitizeUrl(url: string) {
    return this.sanitizer.bypassSecurityTrustUrl(url);
  }

  onLoad(){
    this.apiService.getTeachers().subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          response.data.map((obj: any) => {
            obj['image'] = obj.image;
          })
          this.teachers = response.data;
          console.log(this.teachers);
        }
      },error(error: any){
        console.error(error);
      },
    });
  }


  onSubmit(){
    console.log(this.selectedTeacher.value);
    if(this.isEdit){
     this.apiService.updateTeacher(this.id, this.selectedTeacher.value).subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          alert(response.message);
          this.onLoad();
          this.selectedTeacher.reset();
        }
      },error(error: any){
        console.error(error);
      },
    });
    }else{
      this.apiService.addTeacher(this.selectedTeacher.value).subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          alert(response.message);
          this.onLoad();
          this.selectedTeacher.reset();
        }
      },error(error: any){
        console.error(error);
      },
    });
    }
  }

  edit(teacher: any){
    this.isEdit = true;
    this.selectedTeacher.patchValue({
      
      name: teacher.name,
      subject: teacher.subject,
      designation: teacher.designation,
      bio: teacher.bio,
      image: teacher.image,
    });
    this.id = teacher._id;
  }

  delete(teacher: any){
    console.log(teacher);
    this.apiService.deleteTeacher(teacher._id).subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          alert(response.message);
          this.onLoad();
        }
      },error(error: any){
        console.error(error);
      },
    });
  }
}
