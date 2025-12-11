import { useNavigate } from "react-router";

export default function Home({ isSignIn, setIsSignIn }){
    const navigate = useNavigate();
    function clickStartButton(){
        if(isSignIn === true){
            navigate('/mission');
        }else{
            navigate('/signin')
        }
    };

    return(
        <div className="flex flex-col">
            <div className="flex max-md:justify-center items-center">
                <div>
                    <img 
                        src="https://www.shutterstock.com/zh-Hant/blog/wp-content/uploads/sites/11/2020/03/shutterstock_1174702621-1.png?w=1250&h=960&crop=1" 
                        alt="工作示意圖"
                        className="max-md:hidden object-cover w-[50dvw] h-[80dvh] rounded-r-full"
                        
                    />
                </div>
                <div className="max-sm:mx-1 max-md:mx-10 mx-20 my-10 md:max-w-[35dvw]">
                    <h3 className="text-2xl font-bold">每天的活力從安排工作開始</h3>
                    <div>
                        工作安排至關重要，它能幫你釐清目標、釋放壓力、提升效率，確保精力花在最有價值的事上，避免瞎忙；有效安排能讓你專注當下、減少分心、掌握工作節奏，實現工作與生活平衡，是掌控職場與生活品質的關鍵能力。 
                    </div>
                    <button 
                        className="relative left-[40%] bg-gray-700 mt-2 px-3 py-2 border rounded-[10px] hover:bg-gray-800"
                        onClick={clickStartButton}
                    >
                        現在開始
                    </button>
                </div>
            </div>
        </div>
    );
}