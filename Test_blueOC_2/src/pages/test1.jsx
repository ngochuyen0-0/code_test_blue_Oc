import React, { useState } from 'react'

function test1() {
    const [input, setInput] = useState("")
    const [res, setRes] = useState("")

    const array = [1,2,5,7,8,9,24, 56, 89]

    // kiểm tra mảng tìm giá trị cho sẵn
    const checkArray = (arr, value) => {
        let left = 0;
        let right = arr.length - 1;

        while (left <= right) {
            let mid = Math.floor((left + right) / 2);

            if (arr[mid] === value) {
                return true;
            } else if (arr[mid] < value) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }

        return false;
    };
   

    const handleCheck = () => {
        const num = Number(input)
        const result = checkArray(array, num)
        setRes(result);
        console.log(result);

        // test case thử các giá trị
        console.log(checkArray(array, 5));   // true
        console.log(checkArray(array, 4));   // false
        console.log(checkArray(array, 89));  // true
        console.log(checkArray(array, 100)); // false
    }

  return (
    <div>
      <p className='text-red-500 text-4xl'>array = [1,2,5,7,8,9,24, 56, 89]</p>
      <input type="text" placeholder='nhập số cần tìm' value={input} onChange = {(e) => setInput(e.target.value)} />
      <button onClick={() => handleCheck()} className='bg-red-500'>nhấn đê</button>
      <p className='text-red-500'>kết quả là (true /  false) :  {String(res)}</p>
    </div>
  )
}

export default test1
