import React, { useEffect, useState } from "react";

function Test3() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [datadetal, setDatadetal] = useState([]);

  const fetchApi = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const result = await res.json();

      // giả lập delay 2 giây trước khi hiển thị dữ liệu
      setTimeout(() => {
        setData(result);
        setLoading(false);
      }, 1000);
    } catch (err) {
      console.log("Lỗi fetch API:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApi();
  }, []);

  const handleClick = (id) => {
    const selectitem = data.filter((item) => item.id === id);
    setDatadetal(selectitem);
    console.log(selectitem);
  }

  return (
    <div className="w-full text-center">
      <p className="bg-red-500 text-4xl mb-6">
        hay yeu toi di vi toi rat yeu ban
      </p>

      {loading ? (
        <div className="flex flex-col items-center justify-center">
          {/* Vòng quay */}
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-blue-500 text-xl mt-4">Đang tải dữ liệu...</p>
        </div>
      ) : (
        data.slice(0, 10).map((item, index) => (
          <div
            key={item.id}
            className="border p-4 m-4 rounded shadow-lg bg-current"
          >
            <button className="hover:bg-blue-300 text-xxl cursor-pointer" onClick={() => handleClick(item.id)}>STT post {index} : {item.title}</button>
          </div>
        ))
      )}
      {datadetal.map((item, index) => (
        <div key={item.id} className="border p-4 m-4 rounded shadow-lg bg-white">
            {index + 1}
          <h2 className="text-2xl font-bold mb-2">{item.title}</h2>
            <p className="text-gray-700">{item.body}</p>
        </div>
    ))}
    </div>
  );
}

export default Test3;
