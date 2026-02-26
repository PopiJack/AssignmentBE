interface Merchant {
  [key: string]: any
}

const merchants : Merchant = {
  "m1": { name: "Coffee House", stampsRequired: 10 }
};


interface Customer {
  [key: string]: any
}

const customers: Customer = {
  "c1": { name: "Alice", email: "alice@example.com" }
};


// You'll need to create a structure to track stamp cards
interface StampCard {
  [key: string]: any[]
}
const stampCards: StampCard = {"m1": [
    {
      customerId: "c1",
      count: 0
    },
  ]
};

export { merchants, customers, stampCards }