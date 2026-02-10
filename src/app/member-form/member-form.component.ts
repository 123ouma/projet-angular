import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';

@Component({
  selector: 'app-member-form',
  templateUrl: './member-form.component.html',
  styleUrls: ['./member-form.component.css']
})
export class MemberFormComponent implements OnInit {

  // declaration des variables
  form!: FormGroup;

  // initialisation du formulaire
  ngOnInit(): void {
    this.form = new FormGroup({
      cin: new FormControl(null),
      name: new FormControl(''),
      type: new FormControl(''),
      cv: new FormControl(''),
      createddate: new FormControl('')
    });
  }

  sub(): void {
    console.log(this.form.value);
  }
}
