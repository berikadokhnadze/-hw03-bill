//ანგარიშის გაყოფა მეგობრებს შორის
const billText ="150";
const friends = 6; 
const wallet = 50;
 
const bill = Number(billText);
const leftOver = bill % friends
const share = (bill-leftOver) / friends;
console.log (leftOver)
console.log(share);
console.log(friends % 2 === 2)
const enoughMoneyForBill = wallet > share && bill > 2;
console.log (enoughMoneyForBill)
console.log(Number("ten")); // დაბეჭდავს NaN,რადგან რიცხვი არაა 
console.log (`ანგარიში: ${bill}
მეგობრების რაოდენობა: ${friends}
თითო მეგობრის გადასახდელი თანხა: ${share}`)


