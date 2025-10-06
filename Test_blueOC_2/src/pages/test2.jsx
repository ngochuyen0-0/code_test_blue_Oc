import React from 'react';

function Test2() {
  const bestRunLength = (N, arr) => {
    let maxSum = arr[0];
    let currentSum = arr[0];

    let bestLength = 1;
    let currentLength = 1;

    for (let i = 1; i < N; i++) {
      if (currentSum + arr[i] >= arr[i]) {
        currentSum += arr[i];
        currentLength += 1;
      } else {
        currentSum = arr[i];
        currentLength = 1;
      }

      if (currentSum > maxSum) {
        maxSum = currentSum;
        bestLength = currentLength;
      }
    }

    return bestLength;
  };

  // Test data
  const result1 = bestRunLength(5, [-2, 1, -3, 4, -1]); // expect 1
  const result2 = bestRunLength(6, [-1, 2, 3, -2, 5, -3]); // expect 4

  return (
    <div className="text-3xl p-4">
      <p>Kết quả test 1: {result1}</p>
      <p>Kết quả test 2: {result2}</p>
    </div>
  );
}

export default Test2;
