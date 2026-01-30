import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact-dashboard.html',
  styleUrl: './contact-dashboard.scss'
})
export class ContactDashboard {
  contacts: any = [];
  selectedContact = {
    email: '',
    name: '',
    phone: 'null',
    subject: '',
    message: '',
  }
  ngOnInit(){
    window.scrollTo(0,0);
    this.onLoad();
  }

  constructor(private apiService: Api){

  }

  onLoad(){
    this.apiService.getContacts().subscribe({
      next: (response: any) => {
        if(response && response['status'] === 'Y'){
          this.contacts = response.data;
          console.log(this.contacts);
          
        }
      },error(error: any){
        console.error(error);
      },
    });
  }
  viewContact(contact: any){
    this.selectedContact = contact;
  }

  deleteContact(contact: any){
    console.log(contact);
    this.apiService.deleteContact(contact._id).subscribe({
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
