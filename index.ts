let age = 19;

age = 20;
let number: number = 19;

number = 30;

let namre: string = "ashiqul islam";



let numbers: number[] = [20, 30];

let arr: [number, number, string, null] = [20, 30, "shaon", null];

let allAny: any = [
  20,
  "shaon",
  null,
  undefined,
  true,
  false,
  ["sojib", "shaharear", "minhaz", "mugdo"],
  { name: "sojib", age: "21" },
];

let rol: string | number = "first";

rol = 1;
rol = "protom";

type User = {
  name: string;
  age: number;
  nid: number;
};

let userInfo: User = {
  name: "Ashiq",
  age: 29,
  nid: 12345677856,
};


enum Role {
  Admin = "ADMIN",
  User = "USER",
  Guest = " GUEST",
}

enum Roles {
  Admin = 1,
  User ,
  Guest ,
}

let userRoles: Roles = Roles.User;

function sum( a:number , b :number){
    console.log(a+b)
}
sum(20 , 30)

function sums( a:number , b :number):string{
    return  "good"
}
sums(11 , 11)



interface Rectangle {
    height : number,
    width : number
}
interface ColorRectangle extends Rectangle {
   color:string
}

const propartys : ColorRectangle = {
    height:20,
    width : 10 ,
    color: 'red'

}

console.log(propartys)
