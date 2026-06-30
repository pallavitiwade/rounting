import { Injectable } from '@angular/core';
import { Iuser } from '../models/user';
import { Observable, of } from 'rxjs';
import { Ires } from '../models/products';

@Injectable({
  providedIn: 'root'
})
export class UserServiceService {

  userArr:Array<Iuser> = [
  {
    userName: "Amit",
    userId: '101',
    userRole: "Admin",
    profileDescription: "Angular developer with 2 years of experience.",
    profileImage:"https://tse2.mm.bing.net/th/id/OIP.W4k8lwgYiptNEPz1L3_7iAHaHa?pid=Api&P=0&h=180",
    skills: ["Angular", "TypeScript", "JavaScript"],
    experienceYears: "1 to 3 years",
    isActive: true,
    address: {
      current: {
        city: "Pune",
        state: "Maharashtra",
        country: "India",
        zipcode: '411001'
      },
      permanent: {
        city: "Latur",
        state: "Maharashtra",
        country: "India",
        zipcode: '413512'
      }
    },
    isAddSame: false
  },

  {
    userName: "Rahul",
    userId: '126',
    userRole: "candidate",
    profileDescription: "Node.js backend developer working with MongoDB.",
    profileImage: "https://tse2.mm.bing.net/th/id/OIP.YJyjDiGIgvc43lEFchbHDwHaHa?pid=Api&P=0&h=180",
    skills: ["Node.js", "Express", "MongoDB"],
    experienceYears: "1 to 3 years",
    isActive: true,
    address: {
      current: {
        city: "Mumbai",
        state: "Maharashtra",
        country: "India",
        zipcode: '400001'
      },
      permanent: {
        city: "Mumbai",
        state: "Maharashtra",
        country: "India",
        zipcode: '400001'
      }
    },
    isAddSame: false
  },

  {
    userName: "Priya",
    userId:'135',
    userRole: "candidate",
    profileDescription: "Frontend developer specialized in React and Angular.",
    profileImage: "https://tse4.mm.bing.net/th/id/OIP.0wfieT14ORvA6txI3NSgFQHaHa?pid=Api&P=0&h=180",
    skills: ["React", "Angular", "Bootstrap"],
    experienceYears: "3 to 5 years",
    isActive: true,
    address: {
      current: {
        city: "Hyderabad",
        state: "Telangana",
        country: "India",
        zipcode: '500001'
      },
      permanent: {
        city: "Nagpur",
        state: "Maharashtra",
        country: "India",
        zipcode: '440001'
      }
    },
    isAddSame: false
  }
];

  constructor() { }

fetchUsers():Observable<Array<Iuser>>{
  return of(this.userArr)
}
fetchUserById(id:string):Observable<Iuser>{
  let userObj=this.userArr.find(u=>u.userId===id)!
  return of(userObj)
}
addUser(user:Iuser):Observable<Ires<Iuser>>{
  this.userArr.unshift(user)
  return of({
    msg:`The User with Id ${user.userId} is Added Successfully !!! `,
    data:user
  })
}

updateUser(user:Iuser):Observable<Ires<Iuser>>{
  let getIndex=this.userArr.findIndex(u=>u.userId===user.userId)
  this.userArr[getIndex]=user
  return of({
    msg:`The user with is ${user.userId} is updated successfully !!!`,
    data:user
  })
}




}
