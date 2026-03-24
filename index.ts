let name: any = "Fahad";
name = 123;
console.log(name);
let arr: Array<number> = [2];
arr.push(3);
console.log(arr);

let newarr: number[] = [4, 5];
newarr.push(6);
console.log(newarr);
let updatearr: readonly number[] = [3, 4];
// updatearr.push(5);
console.log(updatearr);

let head: unknown = newarr[1];
console.log(head);

//tuples
let ourtuples: readonly [number, boolean, string] = [12, true, "Hello"];
// ourtuples.push(23);
// ourtuples.push("hello");
// ourtuples.push(false);
console.log(ourtuples);

let obj: { name: string; age: number } = {
  name: "Fahad",
  age: 25,
};
console.log(obj);
let obj1: { name: string; age?: number } = {
  name: "Fahad",
  // age: 25,
};
console.log(obj1);

// type alias
type Caryear = number;
type Carname = string;
type Carmodel = number;
type Carstock = boolean;

type Car = {
  name: Carname;
  year: Caryear;
  mode: Carmodel;
  isStock: Carstock;
};
const Cardetail: Car = {
  name: "toyotta",
  year: 2022,
  mode: 2022,
  isStock: false,
};
console.log(Cardetail);
interface Animal {
  name: string;
}
interface Animal {
  age: number;
}
const Dog: Animal = {
  name: "JONI",
  age: 25,
};
console.log(Dog);
