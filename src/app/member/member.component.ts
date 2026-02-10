import { Component, OnInit } from '@angular/core';
import { MemberService } from 'src/Services/member.service';

interface Member {
  id: string;
  cin: string;
  name: string;
  type: string;
  cv: string;
  createddate: string;
}

@Component({
  selector: 'app-member',
  templateUrl: './member.component.html',
  styleUrls: ['./member.component.css']
})
export class MemberComponent implements OnInit {

  constructor(private MS: MemberService) {}

  // saisir les données des membres
  datasource: Member[] = [];

  ngOnInit() {
    // appel du service pour récupérer la liste des membres
    this.MS.GetAllMembers().subscribe((x: Member[]) => { //honi nhot les action ili nhbhom ydhhorlolii fil front 
      this.datasource = x;
    });
  }

  displayedColumns: string[] = ['1', '2', '3', '4', '5', '6','7'];

  editMember(m: Member) {
    console.log('edit member', m);
  }

  deleteMember(id: string) {
    this.MS.deleteMember(id).subscribe(() => {
      this.datasource = this.datasource.filter(x => x.id !== id);
    });
  }
}
