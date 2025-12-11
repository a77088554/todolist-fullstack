import { useState, useEffect } from "react";

export default function Mission({ isSignIn }) {

    const [missionList, setMissionList] = useState([]);
    const [mission, setMission] = useState("");
    const [deadline, setDeadline] = useState("");

    // 取得任務
    const fetchMissions = async () => {
        const res = await fetch("http://localhost:3001/");
        const data = await res.json();
        setMissionList(data);
        // data=[{}, {}, {}]
        console.log(data)
    };

    // 進入頁面時抓取任務（只有登入才抓）
    useEffect(() => {
        if (isSignIn) {
            fetchMissions();
        }
    }, [isSignIn]);

    // 新增任務
    const handleAddMission = async () => {
        if (!mission) return alert("請輸入任務內容");

        await fetch("http://localhost:3001/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                mission,
                deadline,
                isDone: false
            })
        });
        
        setMission("");
        setDeadline("");
        fetchMissions(); // 新增後重新讀取資料
    };

    // 更新狀態
    const handleChangeDone = async(id, isDone)=>{
        await fetch(`http://localhost:3001/done/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                isDone
            })
        });

        setMissionList(prev =>
            prev.map(m => m.id === id ? { ...m, isDone: isDone } : m)
        );
    }

    // 刪除任務
    const handleDeleteMission = async(id)=>{
        try{
        await fetch(`http://localhost:3001/delete/${id}`,{
            method: "DELETE"
        });

        setMissionList(prev=>
            prev.filter(m => m.id !== id)
        )}
        catch(error){
            console.log(error);
        }
    }

    // 未登入時顯示
    if (!isSignIn) {
        return (
            <div className="h-dvh flex justify-center items-center">
                <h2 className="text-xl font-bold">請先登入後查看任務。</h2>
            </div>
        );
    }

    // 已登入時顯示任務
    return (
        <div className="h-dvh flex justify-center items-center text-white">
            <div className="w-[500px] bg-gray-700 p-5 rounded-lg shadow-lg">

                <h2 className="font-bold text-2xl mb-4">今日任務</h2>

                {/* 新增任務表單 */}
                <div className="flex flex-col gap-2 mb-4">
                    <input
                        className="border p-2 rounded"
                        type="text"
                        placeholder="任務內容"
                        value={mission}
                        onChange={(e) => setMission(e.target.value)}
                    />

                    <input
                        className="border p-2 rounded"
                        type="date"
                        value={deadline}
                        onChange={(e) => setDeadline(e.target.value)}
                    />

                    <button
                        className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                        onClick={handleAddMission}
                    >
                        新增任務
                    </button>
                </div>

                {/* 顯示任務列表 */}
                <div className="flex flex-col gap-3">
                    {missionList.length === 0 ? (
                        <p className="text-gray-500">目前沒有任務</p>
                    ) : (
                        missionList.map((item) => (
                            <div
                                key={item.id}
                                className="p-3 bg-gray-600 rounded shadow flex justify-between items-center"   
                            >
                                <div className={item.isDone? 'line-through': ''}>
                                    <p className="font-bold">{item.mission}</p>
                                    <p className="text-sm ">
                                        截止：{new Date(item.deadline).toLocaleDateString('zh-TW')}
                                    </p>
                                </div>
                                <input 
                                    type="checkbox"
                                    checked={item.isDone === true || item.isDone === 1}
                                    onChange={e=>{
                                        console.log(e.target.checked);
                                        handleChangeDone(item.id, e.target.checked);
                                    }} 
                                />
                                <button 
                                    className="rounded bg-gray-800 p-1"
                                    onClick={()=>handleDeleteMission(item.id)}
                                > 
                                    清除
                                </button>
                            </div>
                        ))
                    )}
                </div>

            </div>
        </div>
    );
}
