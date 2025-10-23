"use strict";
function HadAnAccount(account) {
    if ('HadAnAccount' in account) {
        return account.HadAnAccount;
    }
    return `you dont have an account ${account}`;
}
HadAnAccount();
