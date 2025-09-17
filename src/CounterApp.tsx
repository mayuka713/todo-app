import { useState, useEffect } from 'react';
import Controls from './components/Controls';
import HistoryList from './components/HistoryList';
import type { CounterHistory } from './types';


export default function CounterApp() {
    //状態
    const [count, setCount] = useState(0);
    const [logs, setLogs] = useState<CounterHistory[]>([]);

    //副作用
    useEffect(() => {
        document.title = `タイトル: ${count}`;
    }, [count]);

    //初期化ろぐ
    useEffect(() => {
        addToHistory(0, '初期化');
    }, []);


    //履歴に追加する共通関数についてわからない
    function addToHistory(newValue: number, action: string) {
        const item: CounterHistory = {
            value: newValue,
            action,
            timestamp: new Date(),
        };
        setLogs(prev => [...prev, item]);
    }

    function incrementBy(step: number) {
        const next = count + step;
        setCount(next);
        addToHistory(next, `+{step}`);
    }

    function decrementBy(step: number) {
        const next = count - step;
        setCount(next);
        addToHistory(next, `-{step}`)
    }

    function reset() {
        setCount(0);
        addToHistory(0, "リセット");
    }
    return (
    <>
        <div>
            <h1>カウンター</h1>
            <p>現在の値: {count}</p>

            <button onClick={() => incrementBy(1)}>+1</button>
            <button onClick={() => decrementBy(1)}>-1</button>
            <button onClick={reset}>リセット</button>

            <h2>履歴</h2>
            <ul>
                {logs.map((log) => (
                    <li key={log.timestamp.toISOString()}>
        {log.value}（{log.action}） {log.timestamp.toLocaleString()}
                    </li>
                ))}

            </ul>

        </div>
        
    </>

);
};

