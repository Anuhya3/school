import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notice-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './notice-dashboard.html',
  styleUrl: './notice-dashboard.scss'
})
export class NoticeDashboard {
  notices: any = [];
  selectedNotice: any = null;
  id: any = '';
  isEdit: boolean = false;

  ngOnInit(){
    window.scrollTo(0,0);
    this.onLoad();
  }

  constructor(private apiService: Api, private fb: FormBuilder){
    this.selectedNotice = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      date: ['',Validators.required],
      category: ['',Validators.required],
    });
  }


  onLoad(){
    this.apiService.getNotices().subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          this.notices = response.data;
          console.log(this.notices);
        }
      },error(error: any){
        console.error(error);
      },
    });
  }


  onSubmit(){
    console.log(this.selectedNotice.value);
    if(this.isEdit){
     this.apiService.updateNotice(this.id, this.selectedNotice.value).subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          alert(response.message);
          this.onLoad();
          this.selectedNotice.reset();
        }
      },error(error: any){
        console.error(error);
      },
    });
    }else{
      this.apiService.addNotice(this.selectedNotice.value).subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          alert(response.message);
          this.onLoad();
          this.selectedNotice.reset();
        }
      },error(error: any){
        console.error(error);
      },
    });
    }
  }

  edit(notice: any){
    this.isEdit = true;
    this.selectedNotice.patchValue({
      
      date: this.formatDateforInput(notice.date),
      description: notice.description,
      title: notice.title,
      category: notice.category,
    });
    this.id = notice._id;
  }

  formatDateforInput(date: any){
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  delete(notice: any){
    console.log(notice);
    this.apiService.deleteNotice(notice._id).subscribe({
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
