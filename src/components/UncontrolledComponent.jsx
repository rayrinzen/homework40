import React, { useRef } from 'react';

const UncontrolledComponent = () => {
  const inputRef = useRef(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(`Введене ім'я: ${inputRef.current.value}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Ім'я:
        <input type="text" ref={inputRef} />
      </label>
      <button type="submit">Надіслати</button>
    </form>
  );
};

export default UncontrolledComponent;
