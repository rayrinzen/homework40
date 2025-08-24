import React, { useState, useEffect } from 'react';

function FetchDataComponent() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2>FetchDataComponent</h2>
      {error && <p>Сталася помилка: {error}</p>}
      {data ? (
        <div>
          <p><b>ID:</b> {data.id}</p>
          <p><b>Заголовок:</b> {data.title}</p>
          <p><b>Текст:</b> {data.body}</p>
        </div>
      ) : (
        <p>Дані завантажуються...</p>
      )}
    </div>
  );
}

export default FetchDataComponent;
