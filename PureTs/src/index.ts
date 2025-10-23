"use strict"
console.log('Go fuck your self Asshole');


type User = {
    name : string,
    Age : number
}


class user {
    public email:string
    name:(string | number) 
    private readonly Id: number
    constructor(email: string, name:(string | number), Id:number){
        this.email = email,
        this.name = name,
        this.Id = Id
    }
}
const sai = new user ('s@s.com', 'Nallapareddy', 124)
console.log(sai)



// get name(): string{
//     return this.name 

// }

// set name(newname) {
//     if (newname == 's'){

//     }


// }

// privare deleteToken(){
//     console.log('Token Deleted')
// }

interface TakePhoto {
    cameramode : string,
    filter: string,
    burst: number
}

// class instagram implements TakePhoto{
//     constructor(
//         public cameramode: string,
//         public filte string,
//         public burst: number



//     )

// }
























