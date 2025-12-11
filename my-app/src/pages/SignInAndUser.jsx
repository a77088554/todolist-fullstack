import { useState } from "react";
import { useNavigate } from "react-router";

export default function SignIn({ isSignIn, setIsSignIn }){
    const [name, setName] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    // 這裡可以改成傳送API到後端資料庫查找使用者
    function handleSubmit(e){
        e.preventDefault();
        if(name === '123456' && password === '123456'){
            document.cookie = 'username=小歐; expires=Thu, 1 Jan 2026 12:00:00 GMT; path=/';        
            setIsSignIn(true);
            navigate('/mission');
        }else{
            console.log('輸入錯誤!');
        }
    }

    return(
        <div className="flex h-[80dvh] justify-center items-center">
            <div className="border-2 rounded-sm md:w-[20dvw] md:h-[40dvh] flex flex-col justify-center items-center">
                <form 
                    action="submit"
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-1 max-md:p-5"
                >
                    <h3 className="text-xl font-bold">登入使用者</h3>
                    <p className="font-bold">帳號:</p>
                    <input type="text" placeholder="輸入:123456" className="border rounded-sm p-1" value={name} onChange={(e)=>setName(e.target.value)}/>
                    <p className="font-bold">密碼:</p>
                    <input type="text" placeholder="輸入:123456" className="border rounded-sm p-1" value={password} onChange={(e)=>setPassword(e.target.value)}/>
                    <div className="w-full flex justify-center">
                        <input 
                            type="submit" 
                            value='登入' 
                            className="w-[60%] border rounded-sm border-gray-500 bg-gray-500 px-1 py-0.5 hover:bg-gray-600"
                        />
                    </div>
                </form>
            </div>
        </div>
    );
}