import { useNavigate } from "react-router";

export default function User({ user, setIsSignIn }){
    const navigate = useNavigate();

    function clickSignOut(){
        document.cookie = 'username=; expires=Thu, 01 Jan 1970 00:00:00 GMT';
        setIsSignIn(false);
        navigate('/signin');
    }
    
    return(
        <div>
            {`使用者${user}登入了`}
            {/* 測試 */}
            <button 
                onClick={clickSignOut}
                className="bg-gray-500"
            >
                登出
            </button>
        </div>
    );
}