var age = 19;
age = 20;
var number = 19;
number = 30;
var namre = "ashiqul islam";
var numbers = [20, 30];
var arr = [20, 30, "shaon", null];
var allAny = [
    20,
    "shaon",
    null,
    undefined,
    true,
    false,
    ["sojib", "shaharear", "minhaz", "mugdo"],
    { name: "sojib", age: "21" },
];
var rol = "first";
rol = 1;
rol = "protom";
var userInfo = {
    name: "Ashiq",
    age: 29,
    nid: 12345677856,
};
var Role;
(function (Role) {
    Role["Admin"] = "ADMIN";
    Role["User"] = "USER";
    Role["Guest"] = " GUEST";
})(Role || (Role = {}));
var Roles;
(function (Roles) {
    Roles[Roles["Admin"] = 1] = "Admin";
    Roles[Roles["User"] = 2] = "User";
    Roles[Roles["Guest"] = 3] = "Guest";
})(Roles || (Roles = {}));
var userRoles = Roles.User;
function sum(a, b) {
    console.log(a + b);
}
sum(20, 30);
function sums(a, b) {
    return "good";
}
sums(11, 11);
var propartys = {
    height: 20,
    width: 10,
    color: 'red'
};
console.log(propartys);
