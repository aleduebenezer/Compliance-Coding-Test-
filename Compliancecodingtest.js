const txn = [
  {
    accountId: "A001",
    accountType: "Retail",
    dailyLimit: 500,
    totalAmount: 505,
    currency: "NGN"
  },
  {
    accountId: "A002",
    accountType: "Retail",
    dailyLimit: 500,
    totalAmount: 520,
    currency: "NGN"
  },
  {
    accountId: "B001",
    accountType: "Business",
    dailyLimit: 1000,
    totalAmount: 1000,
    currency: "NGN"
  },
  {
    accountId: "B002",
    accountType: "Business",
    dailyLimit: 1000,
    totalAmount: 1001,
    currency: "NGN"
  },
  {
    accountId: "X999",
    accountType: "Retail",
    dailyLimit: 500,
    totalAmount: -20,
    currency: "NGN"
  }
];

function findFlaggedAccounts(transactions) {

    // this is where the flagged account would be stored
    let flaggedAccounts = [];

    
    //this iteration helps the program go through each of the transactions
    for (let i = 0; i < transactions.length; i++) {

        let t = transactions[i];

        //this is to check if the account id, account type, daily limit fields exist and are not missing
        if (!t.accountId == null || !t.accountType == null || t.dailyLimit == null || t.totalAmount == null || !t.currency) {
            
            continue;
        }

        //this is to ensure that the currency only recognize NGN 
        if (t.currency !== "NGN") {
            continue;
        }

        //this is to  make sure program only runs when daily Limit and total amount are numbers
        if (typeof t.dailyLimit !== "number" || typeof t.totalAmount !== "number") {
            continue;
        }

        //this is to ensure total amount is positive
        if (t.totalAmount < 0) {
            continue;
        }

        //declaring the limit variable so that I can assign tolerance
        let limit = t.dailyLimit;

        // assigning tolerance of 10NGN for Retail accounts
        if (t.accountType === "Retail") {
            limit = limit + 10;
        }

        //assigning tolerance of 0NGN for Business accounts
        if (t.accountType === "Business") {
            limit = limit;
        }

        // if total amount is greater than exceeded limit, push it to the flagged account array
        if (t.totalAmount > limit) {
            flaggedAccounts.push(t.accountId);
        }
    }
    //return the ids in the flagged account array
    return flaggedAccounts;
}


const result = findFlaggedAccounts(txn)
console.log(result)