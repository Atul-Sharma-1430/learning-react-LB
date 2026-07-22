import React from "react";

/// Jab App component re-render hoga (jaise count change hone par),
// normally ChildComp2 bhi re-render hota.
//
// Lekin React.memo previous aur current props compare karta hai.
// Agar props same hain (jaise ButtonName change nahi hua),
// to ChildComp2 dobara re-render nahi hoga.
//
// Isliye console.log sirf first render par hi chalega.
const ChildComp2 = React.memo((props) => {
  console.log("Child 2 rerendered again");
  return (
    <div>
      <button
        onClick={() => {
          props.handleClick2();
        }}
      >
        {props.ButtonName}
      </button>
    </div>
  );
});

export default ChildComp2;

// <===================================================>
//<====================================================>
// React.memo child component ke previous aur current props compare karta hai.
// Agar props same hain, to child component dobara re-render nahi hota.
// Agar props change ho jayein, tabhi React child component ko re-render karta hai.
// Isse unnecessary re-renders avoid hote hain aur performance improve hoti hai.
// <===================================================>
// <====================================================>

// React.memo IS AN HIGHER ORDER COMPONENT

// <===================================================>
//<====================================================>

// Limitation of React.memo
// Agar function prop normal tarike se pass kiya jaye,
// to parent ke har re-render par naya function create hota hai.
// React.memo ko function ka naya reference milta hai,
// isliye child component bhi dobara re-render ho jata hai.
// Is problem ko solve karne ke liye useCallback use kiya jata hai.

// OR

// React.memo function props ke saath tab tak effective nahi hota
// jab tak function ko useCallback se memoize na kiya ho.
// <====================================================>
//<====================================================>

// <====================================================>
//<====================================================>
// React.memo sirf component ke props compare karta hai.
// Agar props same hain, to child component dobara re-render nahi hota.
//
// Lekin agar props me function pass karte hain, to parent ke har re-render par
// normal function dobara create hota hai. Is wajah se uska reference change ho jata hai,
// aur React.memo ko lagta hai ki prop change ho gaya hai, isliye child component
// firse re-render ho jata hai.
//
// Is problem ko solve karne ke liye useCallback use karte hain.
// useCallback function ko memoize karta hai.
// Agar dependencies same hain, to wahi purana function reuse hota hai,
// naya function create nahi hota. Isliye React.memo ko same props milte hain
// aur child component unnecessary re-render nahi hota.
//<====================================================>
//<====================================================>

//<====================================================>
//                    IMP
//<====================================================>

//   Maan lo Parent Child ko 3 props bhej raha hai:

// 1. name
// 2. age
// 3. handleClick (function)

// Jab Parent re-render hota hai, React.memo previous aur current props compare karta hai.

// name same?
// ✔️

// age same?
// ✔️

// handleClick same?
// ❌

// Agar handleClick normal function hai, to Parent ke har render par uska naya reference ban jata hai.

// React.memo ko lagta hai ki prop change ho gaya hai, isliye Child component dobara re-render ho jata hai.

// Is problem ko solve karne ke liye useCallback use karte hain.

// useCallback function ka reference memoize kar deta hai.
// Agar dependencies same hain, to wahi purana function reference return karta hai.

// Ab jab React.memo props compare karta hai, to function ka reference bhi same milta hai.

// Isliye React.memo ko lagta hai ki koi prop change nahi hua aur Child component unnecessary re-render nahi hota.
//<====================================================>
//<====================================================>
