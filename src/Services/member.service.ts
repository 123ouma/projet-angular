import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Member } from 'src/Modeles/Member';

@Injectable({
  providedIn: 'root'
})
// le décorateur @Injectable permet d’injecter ce service dans d'autres composants ou services
export class MemberService {

  constructor(private httpClient: HttpClient) {
    // crud service for members
  }

  GetAllMembers() : Observable<Member[]> {//observable howa ili fiih les données qui vont arriver mil back
    // envoyer une requete en mode get vers le back end pour recuperer la liste des membres
    return this.httpClient.get<Member[]>('http://localhost:3000/members');
  }

  addMember(m: Member): Observable<void> {
    return this.httpClient.post<void>('http://localhost:3000/members', m);
  }

  getMemberById(id: string): Observable<Member> {
    return this.httpClient.get<Member>('http://localhost:3000/members/' + id);
  }

  updateMember(id: string, m: Member): Observable<void> {
    return this.httpClient.put<void>('http://localhost:3000/members/' + id, m);
  }

  deleteMember(id: string): Observable<void> {
    return this.httpClient.delete<void>('http://localhost:3000/members/' + id);
  }
}
