interface User1{
    name:string
    email:string
}

interface Admin{
    name: string
    email: string
    HadAnAccount : boolean
}


function HadAnAccount (account: User1 | Admin){
    if ('HadAnAccount' in account){
        return account.HadAnAccount
    }
    return `you dont have an account ${account}`
}

HadAnAccount();
