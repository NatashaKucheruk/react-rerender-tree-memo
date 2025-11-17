import React, { useState } from "react";
import RenderBox from "./RenderBox.jsx";

/**
 * Приклад з поясненнями, грунтуючись на книжці Advanced React
 * Ідея в коментарях ( Horodyanska N.)
 * ВЕЛИКИЙ монолітний компонент:
 * уся логіка і "повільна" частина в одному місці.
 */
function MonolithDashboard() {
  const [count, setCount] = useState(0);

  // Повільна частина — робимо трохи роботи при кожному ререндері
  let heavySum = 0;
  for (let i = 0; i < 50000; i++) {
    heavySum += i;
  }

  const status = count % 2 === 0 ? "Парне" : "Непарне";

  const items = [];
  for (let i = 0; i < 5; i++) {
    items.push(
      <li key={i}>Елемент #{i + 1} для значення {count}</li>
    );
  }

  return (
    <RenderBox name="MonolithDashboard (все в одному)">
      <p>
        Кнопка, повільний блок, статус і список знаходяться в одному великому
        компоненті. При зміні <code>count</code> все ререндериться.
      </p>
      <button onClick={() => setCount((c) => c + 1)}>
        Збільшити лічильник: {count}
      </button>

      <RenderBox name="Повільний блок всередині моноліту">
        <p>Тут кожен раз виконується "важкий" розрахунок: {heavySum}</p>
      </RenderBox>

      <RenderBox name="Статус всередині моноліту">
        <p>Статус: {status}</p>
      </RenderBox>

      <RenderBox name="Список всередині моноліту">
        <ul>{items}</ul>
      </RenderBox>
    </RenderBox>
  );
}

/**
 * Окремий повільний компонент, загорнутий у React.memo.
 * Він не приймає пропси, тобто React може його не ререндерити,
 * якщо батько змінився, але сам компонент не змінюється.
 */
const SlowChart = React.memo(function SlowChart() {
  let heavySum = 0;
  for (let i = 0; i < 50000; i++) {
    heavySum += i;
  }

  return (
    <RenderBox name="SlowChart (окремий memo-компонент)">
      <p>Важкий розрахунок виконується один раз: {heavySum}</p>
      <p>
        При кліку на кнопку в іншій частині дерева цей компонент не ререндериться,
        поки не зміняться його пропси.
      </p>
    </RenderBox>
  );
});

function StatusPanel({ count }) {
  const status = count % 2 === 0 ? "Парне" : "Непарне";

  return (
    <RenderBox name="StatusPanel (дрібний компонент)">
      <p>Статус для count = {count}: {status}</p>
    </RenderBox>
  );
}

function ItemsList({ count }) {
  const items = [];
  for (let i = 0; i < 5; i++) {
    items.push(
      <li key={i}>Елемент #{i + 1} для значення {count}</li>
    );
  }

  return (
    <RenderBox name="ItemsList (дрібний компонент)">
      <ul>{items}</ul>
    </RenderBox>
  );
}

function CounterControls({ count, onIncrement }) {
  return (
    <RenderBox name="CounterControls">
      <p>Це невеликий компонент з кнопкою керування станом.</p>
      <button onClick={onIncrement}>
        Збільшити лічильник: {count}
      </button>
    </RenderBox>
  );
}

/**
 * РОЗБИТИЙ варіант:
 * окремі маленькі компоненти + memo для повільної частини.
 */
function SplitDashboard() {
  const [count, setCount] = useState(0);

  return (
    <RenderBox name="SplitDashboard (розбитий на частини)">
      <p>
        Тут ми розбиваємо велику сторінку на дрібні компоненти і виносимо
        повільну частину в окремий <code>SlowChart</code> з <code>React.memo</code>.
      </p>

      <CounterControls
        count={count}
        onIncrement={() => setCount((c) => c + 1)}
      />

      <div className="split-layout">
        <SlowChart />
        <div className="right-column">
          <StatusPanel count={count} />
          <ItemsList count={count} />
        </div>
      </div>

      <p className="note">
        Клікни по кнопці в обох колонках вище та подивись на лічильники
        <code>renders</code> у кожному блоці. У розбитому варіанті повільний блок
        майже не ререндериться.
      </p>
    </RenderBox>
  );
}

export default function App() {
  return (
    <div className="app-root">
      <h1>Ререндеринг: монолітний компонент vs дрібні компоненти</h1>
      <p className="intro">
        Приклад показує різницю між:
        <br />
        <strong>1)</strong> великим монолітним компонентом, де все в одному місці, і
        <br />
        <strong>2)</strong> тим самим інтерфейсом, розбитим на кілька дрібних компонентів
        з виділенням повільної частини.
      </p>

      <div className="two-columns">
        <div>
          <h2>Варіант 1: великий компонент</h2>
          <MonolithDashboard />
        </div>
        <div>
          <h2>Варіант 2: розбитий на дрібні</h2>
          <SplitDashboard />
        </div>
      </div>

      <p className="note">
        Ідея відповідає рекомендаціям з книжки: виносити повільні частини в окремі
        компоненти, зменшувати область, яку зачіпає стан, та за потреби використовувати
        <code>React.memo</code> для стабільних піддерев.
      </p>
    </div>
  );
}
