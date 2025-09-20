const user = {
    hobby: null,
    premium: true,
};
user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;
for(let key of Object.keys(user)) {
    console.log(`${key}: ${user[key]}`);
}

function countProps(obj) {
    let counter = 0;
    for(let key in obj) {
        counter += 1;
    }
    return counter;
}
console.log(countProps(user));

const employeesWork = {
    "Nina": "23",
    "Stella": "18",
    "Mark": "26",
    "Mishelle": "15",
    "John": "22",
    "Michael": "0",
};
function findBestEmployee(employees) {
    let bestEmployee,
        mostWork = -1;
    for(let employee in employees) {
        if(mostWork < Number(employees[employee])) {
            mostWork =  Number(employees[employee]);
            bestEmployee = employee;
        }
    }
    return bestEmployee;
}
console.log(findBestEmployee(employeesWork));

const employeesSalary = {
    "Nina": "66000",
    "Stella": "66000",
    "Mark": "124000",
    "Mishelle": "32000",
    "John": "66000",
    "Michael": "18000",
};
function countTotalSalary(employees) {
    let totalSalary = 0;
    for(let employee in employees) {
        totalSalary += Number(employees[employee]);
    }
    return totalSalary;
}
console.log(countTotalSalary(employeesSalary));

const employees = [
    {
        name: "Nina",
        workThisMonth: Number(employeesWork["Nina"]),
        salary: Number(employeesSalary["Nina"]),
        monthsWorked: 48,
    },
    {
        name: "Stella",
        workThisMonth: Number(employeesWork["Stella"]),
        salary: Number(employeesSalary["Stella"]),
        monthsWorked: 47,
    },
    {
        name: "Mark",
        workThisMonth: Number(employeesWork["Mark"]),
        salary: Number(employeesSalary["Mark"]),
        monthsWorked: 26,
    },
    {
        name: "Mishelle",
        workThisMonth: Number(employeesWork["Mishelle"]),
        salary: Number(employeesSalary["Mishelle"]),
        monthsWorked: 3,
    },
    {
        name: "John",
        workThisMonth: Number(employeesWork["John"]),
        salary: Number(employeesSalary["John"]),
        monthsWorked: 23,
    },
    {
        name: "Michael",
        workThisMonth: Number(employeesWork["Michael"]),
        salary: Number(employeesSalary["Michael"]),
        monthsWorked: 1,
    },
];
function getAllPropValues(arr, prop) {
    let values = [];
    for(let obj of arr) {
        if(prop in obj) {
            values.push(obj[prop]);
        }
    }
    return values;
}
console.log(getAllPropValues(employees, "monthsWorked"));

const products = [
    {
        name: "Cup of noodles",
        price: 39,
        amount: 5,
    },
    {
        name: "Coca cola 1l",
        price: 45,
        amount: 2,
    },
    {
        name: "Pepsi cola 1l",
        price: 35,
        amount: 2,
    },
];
function calculateTotalPrice(allProducts, productName) {
    for(let product of allProducts) {
        if(product["name"] === productName) {
            return product["price"] * product["amount"];
        }
    }
}
console.log(calculateTotalPrice(products, "Cup of noodles"));