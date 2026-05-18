import { useState } from "react";
import "../App";

// Counter

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="counterBox">
        <h1 className="count">{count}</h1>
        <button className="btn add" onClick={() => setCount(count + 1)}>
          Add
        </button>
        <button
          className="btn sub"
          onClick={() => setCount(count === 0 ? 0 : count - 1)}
        >
          Sub
        </button>
        <button className="btn reset" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </div>
  );
}
export { Counter };
// 2. Text Input Preview
function InputPreview() {
  const [name, setName] = useState();
  const [showName, setShowName] = useState();
  function show() {
    setShowName(name);
  }
  function change(e) {
    setName(e.target.value);
  }
  return (
    <>
      <input
        type="text"
        placeholder="Enter your Name"
        onChange={(e) => {
          change(e);
        }}
      />
      <button onClick={show}>Submit</button>
      <h1>{showName}</h1>
    </>
  );
}

export { InputPreview };

//  To Do List

function TodoList() {
  const [data, setData] = useState([]); // to store all todos

  const [val, setVal] = useState(""); // for user entered value

  const [done, setDone] = useState([]); // for completed button color

  function add() {
    if (val.trim() === "") return;

    setData([...data, val]);

    setDone([...done, false]);

    setVal("");
  }

  function Change(e) {
    setVal(e.target.value);
  }

  function remove(index) {
    const newarray = [...data];

    newarray.splice(index, 1);

    setData(newarray);

    const newDone = [...done];

    newDone.splice(index, 1);

    setDone(newDone);
  }

  function complete(index) {
    const newDone = [...done];

    newDone[index] = !newDone[index];

    setDone(newDone);
  }

  return (
    <>
      <div className="container">
        <div className="todoBox">
          <h1 className="title">Todo List</h1>

          <div className="inputSection">
            <input
              type="text"
              value={val}
              placeholder="Enter Todo"
              className="input"
              onChange={(e) => {
                Change(e);
              }}
            />

            <button className="addBtn" onClick={add}>
              Add
            </button>
          </div>

          {data.map((d, index) => {
            return (
              <div className="todoItem" key={index}>
                <p className="todoText">{d}</p>

                <div className="btnSection">
                  <button className="removeBtn" onClick={() => remove(index)}>
                    Remove
                  </button>

                  <button
                    className={done[index] ? "color" : "nocolor"}
                    onClick={() => complete(index)}
                  >
                    {done[index] ? "Completed" : "Pending"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

export { TodoList };

// 4. Toggle Button

function Toggle() {
  const [data, setData] = useState(false);
  function change() {
    setData(!data);
  }
  return (
    <>
      <div>
        <button className={data ? "color" : "nocolor"} onClick={change}>
          {data ? "You are Supper" : "Improve Your Self"}
        </button>
      </div>
    </>
  );
}
export {Toggle}
